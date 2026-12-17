import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { companyDescription } from './resources/company';
import { coverageDescription } from './resources/coverage';
import { eventsDescription } from './resources/events';
import { insolvencyDescription } from './resources/insolvency';
import { monitoringDescription } from './resources/monitoring';
import { sanctionsDescription } from './resources/sanctions';
import { validationDescription } from './resources/validation';
import { BASE_URL } from './shared/constants';
import { requestOptions } from './shared/requestOptions';

export class Prometiam implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Prometiam',
		name: 'prometiam',
		icon: { light: 'file:../../icons/prometiam.svg', dark: 'file:../../icons/prometiam.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'One company data and risk API for 50+ countries: registry records, financial statements, insolvency notices, sanctions screening and change alerts',
		defaults: {
			name: 'Prometiam',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'prometiamApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: BASE_URL,
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Company', value: 'company' },
					{ name: 'Coverage', value: 'coverage' },
					{ name: 'Event', value: 'events' },
					{ name: 'Insolvency', value: 'insolvency' },
					{ name: 'Monitoring', value: 'monitoring' },
					{ name: 'Sanctions Screening', value: 'sanctions' },
					{ name: 'Validation', value: 'validation' },
				],
				default: 'company',
			},
			...companyDescription,
			...sanctionsDescription,
			...insolvencyDescription,
			...monitoringDescription,
			...eventsDescription,
			...validationDescription,
			...coverageDescription,
			requestOptions,
		],
	};
}
