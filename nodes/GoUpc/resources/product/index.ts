import type { INodeProperties } from 'n8n-workflow';

export const productDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					]
				}
			},
			"options": [
				{
					"name": "Get Product Info",
					"value": "Get Product Info",
					"action": "Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).",
					"description": "Retrieve product info for a particular barcode number (UPC, EAN, or ISBN).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/code/{{$parameter[\"code\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /code/{code}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Get Product Info"
					]
				}
			}
		},
		{
			"displayName": "Code",
			"name": "code",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Get Product Info"
					]
				}
			}
		},
		{
			"displayName": "API Key Auth API Key",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (query: key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Product"
					],
					"operation": [
						"Get Product Info"
					]
				}
			}
		},
];
