import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class GoUpcApi implements ICredentialType {
        name = 'N8nDevGoUpcApi';

        displayName = 'Go Upc API';

        icon: Icon = { light: 'file:../nodes/GoUpc/go-upc.png', dark: 'file:../nodes/GoUpc/go-upc.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://go-upc.com/api/v1',
                        required: true,
                        placeholder: 'https://go-upc.com/api/v1',
                        description: 'The base URL of your Go Upc API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'key': '={{$credentials.apiKey}}',
                        },
                },
        };


}
