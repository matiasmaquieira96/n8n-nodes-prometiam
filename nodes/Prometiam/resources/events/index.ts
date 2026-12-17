import type { INodeProperties } from 'n8n-workflow';
import { REGISTRY_COUNTRIES } from '../../shared/countries';
import { cursorPagination, dataAsItems, queryString } from '../../shared/routing';

const showOnlyForEvents = {
	resource: ['events'],
};
const showForSearch = { resource: ['events'], operation: ['search'] };
const showForTimeline = { resource: ['events'], operation: ['timeline'] };

const SCOPE =
	'gazette notices for Spain, France and the United Kingdom; for Switzerland and Slovakia gazette notices as well as register changes; for the other countries register changes (name, status, legal form, registered address), dated when the change first appears in the register data, and for Ireland, Poland and Norway none before 14 October 2026. Chile, New Caledonia, Peru, Honduras, Guatemala, Uruguay, the Dominican Republic, New Zealand, Bulgaria, Georgia, Tanzania, Zambia and Paraguay have none, and in Mexico only LEI-registered entities have them.';

export const eventsDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showOnlyForEvents },
		options: [
			{
				name: 'Search',
				value: 'search',
				action: 'Search corporate events',
				description:
					'Search corporate events by company number or name, or give only the country for its event feed (the last 7 days by default, at most 31 days back). 2 credits a call.',
				routing: {
					request: { method: 'GET', url: '/company-events/search' },
					output: dataAsItems,
				},
			},
			{
				name: 'Timeline',
				value: 'timeline',
				action: 'Get the event timeline of a company',
				description: 'The corporate event history of one company, newest first. 2 credits a call.',
				routing: {
					request: { method: 'GET', url: '/company-events/timeline' },
					output: dataAsItems,
				},
			},
		],
		default: 'search',
	},
	// Search
	{
		displayName: 'Country',
		name: 'eventsCountry',
		type: 'options',
		options: REGISTRY_COUNTRIES,
		required: true,
		default: 'ES',
		displayOptions: { show: showForSearch },
		description: 'Country of the events. Events: ' + SCOPE,
		routing: { send: { type: 'query', property: 'country' } },
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		displayOptions: { show: showForSearch },
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		routing: cursorPagination,
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: { show: { ...showForSearch, returnAll: [false] } },
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 50,
		routing: {
			send: { type: 'query', property: 'limit' },
			output: { maxResults: '={{$value}}' },
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: showForSearch },
		description: 'Give a company number or a company name to search one company; give neither to read the country event feed',
		options: [
			{
				displayName: 'Company Name',
				name: 'companyName',
				type: 'string',
				default: '',
				description: 'Company name to search its events',
				routing: queryString('company_name'),
			},
			{
				displayName: 'Company Number',
				name: 'companyNumber',
				type: 'string',
				default: '',
				description: 'Registration number (for France the SIREN)',
				routing: queryString('company_number'),
			},
			{
				displayName: 'Date From',
				name: 'dateFrom',
				type: 'dateTime',
				default: '',
				description: 'Only events on or after this date. In the country feed: at most 31 days back, else the call is refused.',
				routing: {
					send: {
						type: 'query',
						property: 'date_from',
						value: '={{ $value ? String($value).substring(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Date To',
				name: 'dateTo',
				type: 'dateTime',
				default: '',
				description: 'Only events on or before this date',
				routing: {
					send: {
						type: 'query',
						property: 'date_to',
						value: '={{ $value ? String($value).substring(0, 10) : undefined }}',
					},
				},
			},
			{
				displayName: 'Event Type',
				name: 'eventType',
				type: 'string',
				default: '',
				placeholder: 'e.g. address_change, dissolution, director_change',
				description: 'Kind of event, for example new_incorporation, name_change, address_change, dissolution or liquidation',
				routing: queryString('event_type'),
			},
		],
	},
	// Timeline
	{
		displayName: 'Country',
		name: 'timelineCountry',
		type: 'options',
		options: REGISTRY_COUNTRIES,
		required: true,
		default: 'ES',
		displayOptions: { show: showForTimeline },
		description: 'Country of the company. Events: ' + SCOPE,
		routing: { send: { type: 'query', property: 'country' } },
	},
	{
		displayName: 'Company Number',
		name: 'timelineCompanyNumber',
		type: 'string',
		default: '',
		displayOptions: { show: showForTimeline },
		description: 'Registration number (for France the SIREN). Give this or the company name.',
		routing: queryString('company_number'),
	},
	{
		displayName: 'Company Name',
		name: 'timelineCompanyName',
		type: 'string',
		default: '',
		displayOptions: { show: showForTimeline },
		description: 'Company name, if you have no number',
		routing: queryString('company_name'),
	},
	{
		displayName: 'Limit',
		name: 'timelineLimit',
		type: 'number',
		displayOptions: { show: showForTimeline },
		typeOptions: { minValue: 1, maxValue: 200 },
		default: 50,
		routing: { send: { type: 'query', property: 'limit' } },
		description: 'Max number of results to return',
	},
];
