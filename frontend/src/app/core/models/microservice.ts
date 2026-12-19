/** The backend microservices, each reached through the gateway at /api/<key>. */
export interface Microservice {
  key: string;
  name: string;
  description: string;
}

export const MICROSERVICES: Microservice[] = [
  { key: 'declaration', name: 'Declaration', description: 'Declarations' },
  { key: 'campaign', name: 'Campaign', description: 'Campaigns' },
  { key: 'collection', name: 'Collection', description: 'Collection' },
  { key: 'marketplace', name: 'Marketplace', description: 'Marketplace' },
  { key: 'tannery', name: 'Tannery', description: 'Tanneries' },
];
