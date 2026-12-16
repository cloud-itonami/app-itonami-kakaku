import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMerchant = defineObject({
  apiName: "Merchant",
  displayName: "Merchant",
  pluralDisplayName: "Merchants",
  description: "A registered commercial entity that publishes product offers on the Kakaku platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    merchantName: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    trustScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProduct = defineObject({
  apiName: "Product",
  displayName: "Product",
  pluralDisplayName: "Products",
  description: "A cataloged product item that merchants offer for sale, with canonical attributes and category metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    productName: str(),
    categoryCode: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOffer = defineObject({
  apiName: "Offer",
  displayName: "Offer",
  pluralDisplayName: "Offers",
  description: "A price offer published by a merchant for a specific product, subject to validation and ingestion governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    offerPrice: dbl(),
    currencyCode: str(),
    ingestionTimestamp: ts(),
    sourceUrl: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPriceHistory = defineObject({
  apiName: "PriceHistory",
  displayName: "Price History",
  pluralDisplayName: "Price Historys",
  description: "A time-series record of observed price points for a product, enabling trend analysis and arbitrage detection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    observedPrice: dbl(),
    observationTimestamp: ts(),
    isAnomalous: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSelectorRevision = defineObject({
  apiName: "SelectorRevision",
  displayName: "Selector Revision",
  pluralDisplayName: "Selector Revisions",
  description: "A versioned revision of the offer selector logic, governing which offers are admitted into the comparison pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionNumber: int(),
    activationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyDemandSignal = defineObject({
  apiName: "SupplyDemandSignal",
  displayName: "Supply-Demand Signal",
  pluralDisplayName: "Supply-Demand Signals",
  description: "An aggregated signal reflecting market supply and demand conditions for a product category, used for arbitrage and ranking decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplyCount: int(),
    demandIndex: dbl(),
    aggregationTimestamp: ts(),
    isArbitrageDetected: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMerchantPublishesOffer = defineLink({
  apiName: "merchantPublishesOffer",
  one: {
    object: objMerchant,
    metadata: {
      apiName: "publishedOffers",
      displayName: "publishedOffers",
      pluralDisplayName: "publishedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOffer,
    metadata: {
      apiName: "publishingMerchant",
      displayName: "publishingMerchant",
      pluralDisplayName: "publishingMerchant",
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
      apiName: "coveredProducts",
      displayName: "coveredProducts",
      pluralDisplayName: "coveredProducts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProduct,
    metadata: {
      apiName: "coveringOffers",
      displayName: "coveringOffers",
      pluralDisplayName: "coveringOffers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductAccumulatesPriceHistory = defineLink({
  apiName: "productAccumulatesPriceHistory",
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
      apiName: "trackedProduct",
      displayName: "trackedProduct",
      pluralDisplayName: "trackedProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSelectorRevisionGovernsOfferPipeline = defineLink({
  apiName: "selectorRevisionGovernsOfferPipeline",
  one: {
    object: objSelectorRevision,
    metadata: {
      apiName: "governedOffers",
      displayName: "governedOffers",
      pluralDisplayName: "governedOffers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOffer,
    metadata: {
      apiName: "governingRevision",
      displayName: "governingRevision",
      pluralDisplayName: "governingRevision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProductDrivesSupplyDemandSignal = defineLink({
  apiName: "productDrivesSupplyDemandSignal",
  one: {
    object: objProduct,
    metadata: {
      apiName: "derivedSignals",
      displayName: "derivedSignals",
      pluralDisplayName: "derivedSignals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyDemandSignal,
    metadata: {
      apiName: "drivingProduct",
      displayName: "drivingProduct",
      pluralDisplayName: "drivingProduct",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kakakuPriceIntelligenceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kakakuPriceIntelligenceGovernedRecords",
      displayName: "kakakuPriceIntelligenceGovernedRecords",
      pluralDisplayName: "kakakuPriceIntelligenceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchant,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "kakakuPriceIntelligenceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kakakuPriceIntelligenceDomainItems",
      displayName: "kakakuPriceIntelligenceDomainItems",
      pluralDisplayName: "kakakuPriceIntelligenceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMerchant,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterMerchant = defineCreateObjectAction({
  objectType: objMerchant,
  apiName: "register-merchant",
  displayName: "Register Merchant",
  description: "Registers a new merchant entity on the Kakaku platform, establishing the merchant's identity and initial trust score.",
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
  description: "Ingests a product offer from an external merchant URL, applying validation digest and egress-permitted governance checks before admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerPrice: reqDbl(),
    currencyCode: reqStr(),
    ingestionTimestamp: reqTs(),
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
  description: "Activates a specific selector revision, making it the governing revision for the offer admission pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionNumber: reqInt(),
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
  description: "Compares multiple offers for the same product across merchants, producing a ranked comparison with price-history context.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerPrice: reqDbl(),
    currencyCode: reqStr(),
    ingestionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMatchCandidate = defineCreateObjectAction({
  objectType: objOffer,
  apiName: "match-candidate",
  displayName: "Match Candidate",
  description: "Matches a candidate offer against existing offers using selector revision criteria and supply-demand signal thresholds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    offerPrice: reqDbl(),
    currencyCode: reqStr(),
    ingestionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
