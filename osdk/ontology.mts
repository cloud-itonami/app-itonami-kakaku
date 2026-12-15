import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-kakaku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMerchant = defineObject({
  apiName: "Merchant",
  displayName: "Merchant",
  pluralDisplayName: "Merchants",
  description: "A registered commercial entity that lists products and offers on the Kakaku platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    merchantName: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    trustScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProduct = defineObject({
  apiName: "Product",
  displayName: "Product",
  pluralDisplayName: "Products",
  description: "A catalog item that can be offered by multiple merchants and tracked across price history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    categoryCode: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOffer = defineObject({
  apiName: "Offer",
  displayName: "Offer",
  pluralDisplayName: "Offers",
  description: "A price listing by a merchant for a specific product, ingested from URLs or submitted directly.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceUrl: str(),
    priceAmount: dbl(),
    currencyCode: str(),
    ingestTimestamp: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSelectorRevision = defineObject({
  apiName: "SelectorRevision",
  displayName: "Selector Revision",
  pluralDisplayName: "Selector Revisions",
  description: "A versioned revision of a scraping or matching selector used to extract offer data from merchant pages.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionLabel: str(),
    activationTimestamp: ts(),
    isActive: bool(),
    matchConfidence: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriceHistory = defineObject({
  apiName: "PriceHistory",
  displayName: "Price History",
  pluralDisplayName: "Price Historys",
  description: "A time-series record of price observations for a product, used for trend analysis and arbitrage detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedPrice: dbl(),
    observationTimestamp: ts(),
    isAnomalous: bool(),
    priceDelta: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyDemandSignal = defineObject({
  apiName: "SupplyDemandSignal",
  displayName: "Supply-Demand Signal",
  pluralDisplayName: "Supply-Demand Signals",
  description: "A computed signal representing the balance of supply and demand for a product across merchants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCount: int(),
    demandIndex: dbl(),
    signalTimestamp: ts(),
    isArbitrageDetected: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMerchantListsOffer = defineLink({
  apiName: "merchantListsOffer",
  one: {
    object: objMerchant,
    metadata: {
      apiName: "offers",
      displayName: "offers",
      pluralDisplayName: "offers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOffer,
    metadata: {
      apiName: "merchant",
      displayName: "merchant",
      pluralDisplayName: "merchant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOfferCoversProduct = defineLink({
  apiName: "offerCoversProduct",
  one: {
    object: objOffer,
    metadata: {
      apiName: "products",
      displayName: "products",
      pluralDisplayName: "products",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProduct,
    metadata: {
      apiName: "offer",
      displayName: "offer",
      pluralDisplayName: "offer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductHasPriceHistory = defineLink({
  apiName: "productHasPriceHistory",
  one: {
    object: objProduct,
    metadata: {
      apiName: "priceHistoryRecords",
      displayName: "priceHistoryRecords",
      pluralDisplayName: "priceHistoryRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPriceHistory,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSelectorRevisionAppliedToOffer = defineLink({
  apiName: "selectorRevisionAppliedToOffer",
  one: {
    object: objSelectorRevision,
    metadata: {
      apiName: "ingestedOffers",
      displayName: "ingestedOffers",
      pluralDisplayName: "ingestedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOffer,
    metadata: {
      apiName: "appliedRevision",
      displayName: "appliedRevision",
      pluralDisplayName: "appliedRevision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductGeneratesSignal = defineLink({
  apiName: "productGeneratesSignal",
  one: {
    object: objProduct,
    metadata: {
      apiName: "signals",
      displayName: "signals",
      pluralDisplayName: "signals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "product",
      displayName: "product",
      pluralDisplayName: "product",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMerchant = defineCreateObjectAction({
  objectType: objMerchant,
  apiName: "register-merchant",
  displayName: "Register Merchant",
  description: "Registers a new merchant entity on the Kakaku platform with a unique identity and initial trust score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    merchantName: reqStr(),
    registrationTimestamp: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIngestOfferFromUrl = defineCreateObjectAction({
  objectType: objOffer,
  apiName: "ingest-offer-from-url",
  displayName: "Ingest Offer From URL",
  description: "Scrapes and ingests a product offer from an external merchant URL using the active selector revision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    priceAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateSelectorRevision = defineCreateObjectAction({
  objectType: objSelectorRevision,
  apiName: "activate-selector-revision",
  displayName: "Activate Selector Revision",
  description: "Promotes a selector revision to active status, deactivating the previous revision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionLabel: reqStr(),
    activationTimestamp: reqTs(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompareOffers = defineCreateObjectAction({
  objectType: objOffer,
  apiName: "compare-offers",
  displayName: "Compare Offers",
  description: "Compares multiple offers for the same product across merchants to identify the best available price.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceUrl: reqStr(),
    priceAmount: reqDbl(),
    currencyCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMatchCandidate = defineCreateObjectAction({
  objectType: objSupplyDemandSignal,
  apiName: "match-candidate",
  displayName: "Match Candidate",
  description: "Evaluates supply-demand signals to detect arbitrage opportunities and match candidate products for ranking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplyCount: reqInt(),
    demandIndex: reqDbl(),
    signalTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
