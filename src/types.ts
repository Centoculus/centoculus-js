/**
 * Friendly names for the generated API types (src/generated/schema.ts).
 * Regenerate with `npm run generate` when the API gains fields.
 */
import type { components, operations } from './generated/schema.js';

type Schemas = components['schemas'];
type Body<Op extends keyof operations> = operations[Op] extends { requestBody?: { content: { 'application/json': infer B } } } ? B : never;
type Ok<Op extends keyof operations> = operations[Op] extends { responses: { 200: { content: { 'application/json': infer R } } } } ? R : never;
type Data<Op extends keyof operations> = Ok<Op> extends { data: infer D } ? D : never;

export type Monitor = Schemas['MonitorResource'];
export type MonitorCreate = Schemas['StoreMonitorRequest'];
export type MonitorUpdate = Body<'v1.monitors.update'>;
export type MonitorType = NonNullable<Monitor['type']>;

export type Server = Schemas['ServerResource'];
export type ServerCreate = Body<'v1.servers.store'>;
export type ServerUpdate = Body<'v1.servers.update'>;

export type StatusPage = Schemas['StatusPageResource'];
export type StatusPageCreate = Schemas['StatusPageRequest'];
export type StatusPageUpdate = Partial<Schemas['StatusPageRequest']>;
export type StatusPageNotice = Schemas['StatusPageNotice'];
export type StatusPageNoticeInput = Schemas['StatusPageNoticeRequest'];

export type Incident = Schemas['IncidentResource'];
/** The incident with its timeline, probable cause and the deploys shortly before it began. */
export type IncidentDetail = Incident & Data<'v1.incidents.show'>;

export type NotificationChannel = Schemas['NotificationChannelResource'];
export type NotificationChannelCreate = Schemas['NotificationChannelRequest'];
export type NotificationChannelUpdate = Partial<Schemas['NotificationChannelRequest']>;

export type Deployment = Schemas['DeploymentResource'];
export type DeploymentCreate = Schemas['StoreDeploymentRequest'];

export type Location = Data<'v1.locations.index'> extends Array<infer L> ? L : never;
export type CheckTypes = Data<'v1.check-types'>;
export type Me = Data<'v1.me'>;

export type { components, operations };
