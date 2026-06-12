import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { productDescription } from './resources/product';

export class GoUpc implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Go Upc',
                name: 'N8nDevGoUpc',
                icon: { light: 'file:./go-upc.png', dark: 'file:./go-upc.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Global product lookup API supporting UPC, EAN, ISBN barcodes. Returns name, description, brand, image URL.',
                defaults: { name: 'Go Upc' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevGoUpcApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Product",
					"value": "Product",
					"description": ""
				}
			],
			"default": ""
		},
		...productDescription
                ],
        };
}
