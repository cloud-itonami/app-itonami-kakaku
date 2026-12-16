<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kakaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kakaku-v1`
- **Display Name**: Kakaku Price Intelligence Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kakakuPriceIntelligenceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kakakuPriceIntelligenceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Merchant` (PK: `entityId`) — A registered commercial entity that publishes product offers on the Kakaku platform.
- `Product` (PK: `entityId`) — A cataloged product item that merchants offer for sale, with canonical attributes and category metadata.
- `Offer` (PK: `entityId`) — A price offer published by a merchant for a specific product, subject to validation and ingestion governance.
- `PriceHistory` (PK: `entityId`) — A time-series record of observed price points for a product, enabling trend analysis and arbitrage detection.
- `SelectorRevision` (PK: `entityId`) — A versioned revision of the offer selector logic, governing which offers are admitted into the comparison pipeline.
- `SupplyDemandSignal` (PK: `entityId`) — An aggregated signal reflecting market supply and demand conditions for a product category, used for arbitrage and ranking decisions.
