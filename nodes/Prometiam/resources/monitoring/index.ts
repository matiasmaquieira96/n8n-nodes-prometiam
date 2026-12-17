import type { INodeProperties } from 'n8n-workflow';
import { dataAsItems } from '../../shared/routing';
import { monitoringCreateDescription, monitoringIdDescription } from './create';

const showOnlyForMonitoring = {
	resource: ['monitoring'],
};

export const monitoringDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: showOnlyForMonitoring },
		options: [
			{
				name: 'Create',
				value: 'create',
				action: 'Monitor a company',
				description:
					'Subscribe a company to monitoring: alerts on a status change, dissolution, a sanctions match and corporate events. No credits. Monitored companies per account: Starter 25, Professional 250, Scale 2,500 (free trial 3).',
				routing: {
					request: { method: 'POST', url: '/monitor' },
					output: dataAsItems,
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Stop monitoring a company',
				description: 'Stop a monitor: the subscription is switched off, no further webhook is sent for it and Get then answers 404. No credits.',
				routing: {
					request: { method: 'DELETE', url: '=/monitor/{{ encodeURIComponent($parameter.monitorId) }}' },
					output: dataAsItems,
				},
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a monitor and its alerts',
				description: 'Get one monitor with the company\'s current status and up to 100 recent alerts. No credits.',
				routing: {
					request: { method: 'GET', url: '=/monitor/{{ encodeURIComponent($parameter.monitorId) }}' },
					output: dataAsItems,
				},
			},
			{
				name: 'List',
				value: 'list',
				action: 'List monitored companies',
				description: 'List the account\'s active monitors and the 50 most recent alerts. No credits.',
				routing: {
					request: { method: 'GET', url: '/monitor' },
					output: dataAsItems,
				},
			},
		],
		default: 'list',
	},
	...monitoringCreateDescription,
	...monitoringIdDescription,
];
