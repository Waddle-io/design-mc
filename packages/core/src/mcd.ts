export type Cardinality = "0,1" | "1,1" | "0,n" | "1,n";

export type DataType =
  | "string" | "text" | "integer" | "decimal"
  | "boolean" | "date" | "datetime";

export interface Attribute {
  id: string;
  name: string;
  type: DataType;
  length?: number;
  isIdentifier: boolean;
  mandatory: boolean;
}

export interface Entity {
  id: string;
  name: string;
  attributes: Attribute[];
}

export interface AssociationLink {
  entityId: string;
  cardinality: Cardinality;
}

export interface Association {
  id: string;
  name: string;
  links: AssociationLink[];
  attributes: Attribute[];
}

export interface MCDModel {
  name: string;
  entities: Entity[];
  associations: Association[];
}
