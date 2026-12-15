export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kakaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kakaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kakakupriceintelligence" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKakaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kakaku Price Intelligence Ontology" as const;
export const ONTOLOGY_SUMMARY = "Domain ontology for the Kakaku price-comparison platform, modeling merchants, products, offers, selector revisions, and price history to enable arbitrage detection and demand-supply matching." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kakaku-price-intelligence-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Merchant": "entityId",
  "Product": "entityId",
  "Offer": "entityId",
  "SelectorRevision": "entityId",
  "PriceHistory": "entityId",
  "SupplyDemandSignal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-merchant": {
    "objectType": "Merchant",
    "primaryKey": "entityId"
  },
  "ingest-offer-from-url": {
    "objectType": "Offer",
    "primaryKey": "entityId"
  },
  "activate-selector-revision": {
    "objectType": "SelectorRevision",
    "primaryKey": "entityId"
  },
  "compare-offers": {
    "objectType": "Offer",
    "primaryKey": "entityId"
  },
  "match-candidate": {
    "objectType": "SupplyDemandSignal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
