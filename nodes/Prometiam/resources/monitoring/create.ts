import type { INodeProperties } from 'n8n-workflow';
import { MONITOR_COUNTRIES } from '../../shared/countries';

const showOnlyForMonitoringCreate = {
	resource: ['monitoring'],
	operation: ['create'],
};

export const monitoringCreateDescription: INodeProperties[] = [
	{
		displayName: 'Company ID',
		name: 'monitorCompanyId',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: { show: showOnlyForMonitoringCreate },
		description: 'The Prometiam company ID: the ID field of a search result, as that country returned it',
		routing: { send: { type: 'body', property: 'company_id' } },
	},
	{
		displayName: 'Country',
		name: 'monitorCountry',
		type: 'options',
		options: MONITOR_COUNTRIES,
		default: 'ES',
		displayOptions: { show: showOnlyForMonitoringCreate },
		description:
			'Country of the company. Every served country is monitored except Bulgaria, Chile, Dominican Republic, Georgia, Guatemala, Hong Kong, Honduras, New Caledonia, New Zealand, Paraguay, Peru, South Korea, Tanzania, Uruguay and Zambia.',
		routing: { send: { type: 'body', property: 'country' } },
	},
	{
		displayName: 'Options',
		name: 'options',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: showOnlyForMonitoringCreate },
		description:
			'Alerts: status change, dissolution (dated by the register, or by the check that first saw the company closed, which then says so in detail.date_basis as first_seen_closed), sanctions match, and corporate events: gazette notices for Spain, France, the United Kingdom, Switzerland and Slovakia, register changes elsewhere (Ireland, Poland and Norway from 14 October 2026). The answer holds a webhook secret that is shown once: keep it, it signs every alert POST: check X-Prometiam-Signature-V2 (sha256= and the hex HMAC-SHA256 of the X-Prometiam-Timestamp value, a full stop and the raw body; reject a timestamp older than 300 seconds); X-Prometiam-Signature (the same HMAC of the body alone) stays for older receivers.',
		options: [
			{
				displayName: 'Label',
				name: 'label',
				type: 'string',
				default: '',
				description: 'Your own reference for this monitor (up to 120 characters)',
				routing: { send: { type: 'body', property: 'label', value: '={{ $value || undefined }}' } },
			},
			{
				displayName: 'Webhook URL',
				name: 'webhookUrl',
				type: 'string',
				default: '',
				placeholder: 'https://example.com/prometiam-alerts',
				description:
					'Optional https:// address to POST each alert to. Without it the alerts are still there to read with Get and List.',
				routing: { send: { type: 'body', property: 'webhook_url', value: '={{ $value || undefined }}' } },
			},
		],
	},
];

export const monitoringIdDescription: INodeProperties[] = [
	{
		displayName: 'Monitor ID',
		name: 'monitorId',
		type: 'number',
		required: true,
		default: 0,
		displayOptions: { show: { resource: ['monitoring'], operation: ['get', 'delete'] } },
		description: 'The ID of the monitor, from Create or List',
	},
];
