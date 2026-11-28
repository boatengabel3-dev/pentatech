// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Data = Record<string, any>;

export interface Item {
  id: string;
  collection: string;
  data: Data;
  position: number;
  published: boolean;
}

export interface Submission {
  id: string;
  kind: 'contact' | 'application';
  data: Data;
  status: string;
  created_at: string;
}

export interface MediaFile {
  path: string;
  url: string;
  name: string;
  size?: number;
  created_at?: string;
}

export type FieldType = 'text' | 'textarea' | 'image' | 'tags' | 'bool' | 'select' | 'url';

export interface Field {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  hint?: string;
  required?: boolean;
}

export interface CollectionSchema {
  key: string;
  label: string;
  singular: string;
  description: string;
  titleKey: string;
  subtitleKey?: string;
  imageKey?: string;
  fields: Field[];
}

export interface BlockDef {
  key: string;
  group: string;
  label: string;
  type: 'text' | 'textarea' | 'image';
  default: string;
}
