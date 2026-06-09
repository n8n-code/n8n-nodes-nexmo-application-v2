import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "List Application",
					"value": "List Application",
					"action": "List available applications",
					"description": "List available applications",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/"
						}
					}
				},
				{
					"name": "Create Application",
					"value": "Create Application",
					"action": "Create an application",
					"description": "Create an application",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/"
						}
					}
				},
				{
					"name": "Delete Application",
					"value": "Delete Application",
					"action": "Delete an application",
					"description": "Deleting an application **cannot be undone**.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Get Application",
					"value": "Get Application",
					"action": "Get an application",
					"description": "Get an application",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"id\"]}}"
						}
					}
				},
				{
					"name": "Update Application",
					"value": "Update Application",
					"action": "Update an application",
					"description": "Update an application",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/{{$parameter[\"id\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "The number of applications per page",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "The current page number (starts at 1)",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Application"
					]
				}
			}
		},
		{
			"displayName": "POST /",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "capabilities",
			"type": "json",
			"default": "{\n  \"meetings\": {\n    \"webhooks\": {\n      \"recording_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      },\n      \"room_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      },\n      \"session_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"messages\": {\n    \"webhooks\": {\n      \"inbound_url\": {\n        \"address\": \"https://example.com/webhooks/inbound\",\n        \"http_method\": \"POST\"\n      },\n      \"status_url\": {\n        \"address\": \"https://example.com/webhooks/status\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"rtc\": {\n    \"leg_persistence_time\": 5,\n    \"signed_callbacks\": true,\n    \"webhooks\": {\n      \"event_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"verify\": {\n    \"version\": \"v2\",\n    \"webhooks\": {\n      \"status_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"voice\": {\n    \"conversation_ttl\": 30,\n    \"payments\": {\n      \"gateways\": [\n        {\n          \"credential\": \"26f2a89e-6fcd-11ed-a1eb-0242ac120002\",\n          \"mode\": \"live\",\n          \"type\": \"Stripe\"\n        }\n      ]\n    },\n    \"signed_callbacks\": true,\n    \"webhooks\": {\n      \"answer_url\": {\n        \"address\": \"https://example.com/webhooks/answer\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      },\n      \"event_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      },\n      \"fallback_answer_url\": {\n        \"address\": \"https://fallback.example.com/webhooks/answer\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      }\n    }\n  }\n}",
			"description": "Your application can use multiple products. This contains the configuration for each product. This replaces the application `type` from version 1 of the Application API.",
			"routing": {
				"send": {
					"property": "capabilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Keys",
			"name": "keys",
			"type": "json",
			"default": "{\n  \"public_key\": \"-----BEGIN PUBLIC KEY-----\\nMIIBIjANBgkqhkiG9w0BAQEFAAOCA\\nKOxjsU4pf/sMFi9N0jqcSLcjxu33G\\nd/vynKnlw9SENi+UZR44GdjGdmfm1\\ntL1eA7IBh2HNnkYXnAwYzKJoa4eO3\\n0kYWekeIZawIwe/g9faFgkev+1xsO\\nOUNhPx2LhuLmgwWSRS4L5W851Xe3f\\nUQIDAQAB\\n-----END PUBLIC KEY-----\\n\"\n}",
			"routing": {
				"send": {
					"property": "keys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Demo Application",
			"description": "Application Name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Privacy",
			"name": "privacy",
			"type": "json",
			"default": "{\n  \"improve_ai\": true\n}",
			"description": "Application privacy config",
			"routing": {
				"send": {
					"property": "privacy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Application"
					]
				}
			}
		},
		{
			"displayName": "DELETE /{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Application"
					]
				}
			}
		},
		{
			"displayName": "GET /{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Application"
					]
				}
			}
		},
		{
			"displayName": "PUT /{id}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Capabilities",
			"name": "capabilities",
			"type": "json",
			"default": "{\n  \"meetings\": {\n    \"webhooks\": {\n      \"recording_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      },\n      \"room_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      },\n      \"session_changed\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"messages\": {\n    \"webhooks\": {\n      \"inbound_url\": {\n        \"address\": \"https://example.com/webhooks/inbound\",\n        \"http_method\": \"POST\"\n      },\n      \"status_url\": {\n        \"address\": \"https://example.com/webhooks/status\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"rtc\": {\n    \"leg_persistence_time\": 5,\n    \"signed_callbacks\": true,\n    \"webhooks\": {\n      \"event_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"verify\": {\n    \"version\": \"v2\",\n    \"webhooks\": {\n      \"status_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"http_method\": \"POST\"\n      }\n    }\n  },\n  \"voice\": {\n    \"conversation_ttl\": 30,\n    \"payments\": {\n      \"gateways\": [\n        {\n          \"credential\": \"26f2a89e-6fcd-11ed-a1eb-0242ac120002\",\n          \"mode\": \"live\",\n          \"type\": \"Stripe\"\n        }\n      ]\n    },\n    \"signed_callbacks\": true,\n    \"webhooks\": {\n      \"answer_url\": {\n        \"address\": \"https://example.com/webhooks/answer\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      },\n      \"event_url\": {\n        \"address\": \"https://example.com/webhooks/event\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      },\n      \"fallback_answer_url\": {\n        \"address\": \"https://fallback.example.com/webhooks/answer\",\n        \"connection_timeout\": 500,\n        \"http_method\": \"POST\",\n        \"socket_timeout\": 3000\n      }\n    }\n  }\n}",
			"description": "Your application can use multiple products. This contains the configuration for each product. This replaces the application `type` from version 1 of the Application API.",
			"routing": {
				"send": {
					"property": "capabilities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Keys",
			"name": "keys",
			"type": "json",
			"default": "{\n  \"public_key\": \"-----BEGIN PUBLIC KEY-----\\nMIIBIjANBgkqhkiG9w0BAQEFAAOCA\\nKOxjsU4pf/sMFi9N0jqcSLcjxu33G\\nd/vynKnlw9SENi+UZR44GdjGdmfm1\\ntL1eA7IBh2HNnkYXnAwYzKJoa4eO3\\n0kYWekeIZawIwe/g9faFgkev+1xsO\\nOUNhPx2LhuLmgwWSRS4L5W851Xe3f\\nUQIDAQAB\\n-----END PUBLIC KEY-----\\n\"\n}",
			"routing": {
				"send": {
					"property": "keys",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Name",
			"name": "name",
			"type": "string",
			"default": "Demo Application",
			"description": "Application Name",
			"routing": {
				"send": {
					"property": "name",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Privacy",
			"name": "privacy",
			"type": "json",
			"default": "{\n  \"improve_ai\": true\n}",
			"description": "Application privacy config",
			"routing": {
				"send": {
					"property": "privacy",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Application"
					]
				}
			}
		},
];
