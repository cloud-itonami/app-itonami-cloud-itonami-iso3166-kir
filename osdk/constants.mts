export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-kir" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kiribatimarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Kir" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kiribati Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for Kiribati public-sector market-entry compliance covering Central Procurement Unit tendering, MTCIC business registration, and Foreign Investment Act screening under the Public Pro" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/kiribati-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementTender": "tenderId",
  "BusinessRegistration": "registrationId",
  "ForeignInvestmentScreening": "screeningId",
  "CompliancePhase": "phaseId",
  "AuditLedgerEntry": "entryId",
  "StatuteReference": "referenceId"
} as const;
export const ACTION_BINDINGS = {
  "publish-tender-notice": {
    "objectType": "ProcurementTender",
    "primaryKey": "tenderId"
  },
  "register-business-entity": {
    "objectType": "BusinessRegistration",
    "primaryKey": "registrationId"
  },
  "conduct-foreign-investment-screen": {
    "objectType": "ForeignInvestmentScreening",
    "primaryKey": "screeningId"
  },
  "advance-compliance-phase": {
    "objectType": "CompliancePhase",
    "primaryKey": "phaseId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "verify-statute-citation": {
    "objectType": "StatuteReference",
    "primaryKey": "referenceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
