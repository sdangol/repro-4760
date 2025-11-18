import { SendMessageBatchCommand, SQSClient } from '@aws-sdk/client-sqs';

const sqs = new SQSClient({ region: process.env.AWS_REGION });

const queueUrl = process.env.QUEUE_URL;

try {
    const result = await sqs.send(
        new SendMessageBatchCommand({
            QueueUrl: queueUrl,
            Entries: [
                {
                    Id: "1",
                    MessageBody: JSON.stringify({
                        product: {
                            code: '1',
                            items: [
                                {
                                    itemId: 'sku1',
                                    quantity: 1.0,
                                },
                                {
                                    itemId: 'sku2',
                                    quantity: 1.083,
                                },
                                {
                                    itemId: 'sku3',
                                    quantity: 5.0,
                                },
                                {
                                    itemId: 'sku4',
                                    quantity: 4.0,
                                },
                            ],
                        },
                    }),
                },
                {
                    Id: "2",
                    MessageBody: JSON.stringify({
                        product: {
                            code: '2',
                            items: [
                                {
                                    itemId: 'sku1',
                                    quantity: 1.0,
                                },
                                {
                                    itemId: 'sku2',
                                    quantity: 1.083,
                                },
                                {
                                    itemId: 'sku3',
                                    quantity: 5.0,
                                },
                                {
                                    itemId: 'sku4',
                                    quantity: 4.0,
                                },
                            ],
                        },
                    }),
                },
                {
                    Id: "3",
                    MessageBody: JSON.stringify({
                        product: {
                            code: '3',
                            items: [
                                {
                                    itemId: 'sku1',
                                    quantity: 1.0,
                                },
                                {
                                    itemId: 'sku2',
                                    quantity: 1.083,
                                },
                                {
                                    itemId: 'sku3',
                                    quantity: 5.0,
                                },
                                {
                                    itemId: 'sku4',
                                    quantity: 4.0,
                                },
                            ],
                        },
                    }),
                }
            ]
        })
    );
    console.log('Message sent');
    console.log(result);
} catch (error) {
    console.error('Error:', error);
}
