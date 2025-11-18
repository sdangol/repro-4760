import {
  BatchProcessor,
  EventType,
  processPartialResponse,
} from '@aws-lambda-powertools/batch';
import { extractDataFromEnvelope } from '@aws-lambda-powertools/jmespath/envelopes';
import { Logger } from '@aws-lambda-powertools/logger';
import type { SQSEvent, SQSRecord } from 'aws-lambda';

const processor = new BatchProcessor(EventType.SQS);
const logger = new Logger();
const elementQuantityMap = {};

const recordHandler =
  (qtyMap: Record<string, number[]>) => (record: SQSRecord) => {
    const { product } = extractDataFromEnvelope<{
      product: { code: string; items: [{ itemId: string; quantity: number }] };
    }>(record, 'powertools_json(body)');

    const productCode = product.code;
    const items = product.items;

    for (const item of items) {
      const id = item.itemId;
      const qty = Math.ceil(item.quantity);

      if (!qtyMap[id]) {
        qtyMap[id] = [qty];
      } else {
        qtyMap[id]?.push(qty);
      }
    }
    logger.info(`Processed Product ${productCode}`, { qtyMap });
  };

export const handler = (event: SQSEvent) => {
  logger.logEventIfEnabled(event, true);
  const results = processPartialResponse(event, recordHandler(elementQuantityMap), processor, {
    processInParallel: false,
  });
  logger.info('Batch Processing Complete', { results });
  return results;
};
