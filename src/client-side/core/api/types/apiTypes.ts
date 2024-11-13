import { enumToArray } from "~/utils/tsUtils";

export const enum LevelType {
  level_Objects = 0, // Allgemein
  level_Users = 1, // Benutzer
  level_Properties = 2, // Merkmale
  level_WorkFlows = 3, // Workflow
  level_Compounds = 4, // Verbünde
  level_Valuelists = 5, // Wertelisten
  level_Classes = 6, // Klassifizierungen
  level_Languages = 7, // *** nicht verwendet ***
  level_Units = 8, // Einheiten
  level_NodeTypes = 9, // all nodetypes available
  level_Scripting = 10, // Scripting
  level_Print = 11, // Printvorlagen
  level_Preferences = 12, // Globale Einstellungen
  level_Webconfig = 13, // Webkonfiguration
  level_MountPoints = 14, // mounted device list
  level_Images = 15,
}

export interface INodeAttributes {
  ONS?:number| string
  MFX?:number| string
  MFC?:number| string
  CFF?:number| string
  DST?:number| string
  MET?:TMET
}

export const enum LinkType {
  lt_Normal = 1, //  2 Normaler Link unter Objekten, z.B. Klasse zu Produkt
  lt_ObjectLink = 2, //  4 Objektmerkmal
  lt_Link = 3, //  8 Verweislink
  lt_Cross = 4, // 16 Zur Vermeidung von Loops auf gleichem Level z.B. Link zum Hauptobjekt, z.B. Benutzer->Benutzergruppe, merkmale->merkmle klassifiziert
  lt_OneLevel = 9, // 512 Normaler Link zu einem vererbten Merkmal, Vererbungstiefe ist per Definition 1 Ebene
  lt_ValueLink = 11, // 2048 Link zu Value
  lt_RootLink = 12, // 4096 Link bis zum Root, Vererbungstiefe unendlich (bis Root)
}

export const SubTypes = {
  0: "st_None",
  2: "st_RefToValue", // dt_MediaRef->valueMedia, rest->valueReference of propertystype
  3: "st_RefToNode", // dt_ObjectLink-valueReference
  4: "st_RefToLink"
};

export const enum SubType {
  st_None,
  st_Undefined,
  st_RefToValue, // dt_MediaRef->valueMedia, rest->valueReference of propertystype
  st_RefToNode, // dt_ObjectLink-valueReference
  st_RefToLink
}

export const enum DataType {
  dt_Text = 1,
  dt_Memo = 2,
  dt_Number = 3,
  dt_boolean = 4,
  dt_Object = 5,
  dt_Table = 6,
  dt_MediaRef = 7,
  dt_ObjectLink = 8, // at_ORL, at_ORT
  dt_Date = 9
}

export const enum TableSource { // TTableSource
  ts_Unknown = 0,
  ts_Text = 1,
  ts_Num = 2,
  ts_Ref = 3,
  ts_Media = 4,
  ts_Memo = 5,
  ts_Table = 6,
  ts_Context = 7
}

export const enum TableSourcePow2 { // TTableSource
  ts_Unknown = 0,
  ts_Text = 1,
  ts_Num = 4,
  ts_Ref = 8,
  ts_Media = 16,
  ts_Memo = 32,
  ts_Table = 64,
  ts_Context = 128
}

// -1 default 0 false

export const enum TNST {
  nst_Number = -1, //
  nst_MinMax = 0,
  nst_Min = 1,
  nst_Max = 2,
  nst_Auto = 3, //  von bis ..
  nst_Toleranz = 4 // technical
}

export const enum TDST {
  dst_Date = -1,
  dst_MinMax = 0
}

export const enum TNSS {
  nss_Cardinal = -1, // number is of type int
  nss_Float = 0, // number is of type float
}

// Determines the content of a text or memo field
// It is an attribut of a property
export const enum TCFF {
  plain = -1, // Plain text
  html = 0, // html content
}

export const enum TMET {
  "none"=-1,
  "undefined",
  "images",
  "pdf",
  "downloads",
  "other"
} ;

// TODO: redefine constants and put inside here
export function initAPITypes () {
  return {
    // @ts-ignore
    MET: enumToArray(TMET) as typeof TMET
  };
}

export const enum TMLA {
  default = -1,
  single = 0,
  multi,
  noAlternative = 2
}

export const enum TNCU {
  noUnit = -1,
  unitSingleLang = 0,
  unitMultiLang,
}

export const enum TMLX {
  single = -1,
  multi = 1,
  fix = 2
}

export const enum TNodetype {
  nt_Unknown = 0, // Oder freie Fläche
  nt_Base = 1, // Basisnode für allgem. Objekte
  nt_Property = 2, // Merkmal
  nt_PropertyGroup = 3, // Merkmalgruppe
  nt_Compound = 4, // Verbund
  nt_CompoundGroup = 5, // Verbundgruppe
  nt_User = 6, // Benutzer
  nt_UserGroup = 7, // Benutzergruppe
  nt_ValuelistGroup = 8, // Wertelistegruppe
  nt_Valuelist = 9, // Werteliste
  nt_ValueGroup = 10, // WerteGruppe
  nt_ValuelistValue = 11, // Werte der Werteliste
  nt_LanguageGroup = 12, // Sprachgruppe
  nt_Language = 13, // Sprache
  nt_Unit = 14, // Einheit
  nt_UnitGroup = 15, // Einheitengruppe
  nt_Currency = 16, // Währung
  nt_CurrencyGroup = 17, // Währungsgruppe
  nt_ScriptGroup = 18, // Scriptinggruppe
  nt_Script = 19, // Script
  nt_CatalogClass = 20, // Katalogklasse (nicht verwendet)
  nt_Catalog = 21, // Katalog
  nt_Class = 22, // Klasse
  nt_Product = 23, // Objekt
  nt_Variant = 24, // Variante
  nt_Value = 25, // Wert eines Merkmals            (Kein wirklicher Nodetyp)
  nt_MValue = 26, // Mehrfachwert eines Merkmals    (Kein wirklicher Nodetyp)
  nt_RValue = 27, // Ein Wert mit Rechteinformation (Kein wirklicher Nodetyp)
  nt_Printer = 28, // Ein Drucker Client
  nt_Device = 29, // Ein anwendung
  nt_PrintCommand = 30, // Seitenumbruch
  nt_PrintCatalog = 31, // Druckkatalog
  nt_PrintSection = 32, // Druckabschnitt
  nt_Level = 33, // Z-Level (Kein wirklichern Nodetyp) vw in Form Relationen
  nt_Group = 34, // Produktgruppen
  nt_ClassCatalog = 35, // Katalog für Klassifizierungen
  nt_Customer = 36, // Kunde
  nt_CustomerGroup = 37, // Kundengruppe
  nt_Supplier = 38, // Lieferant
  nt_SupplierGroup = 39, // Lieferantengruppe
  nt_RestObject = 40, // *** frei Schlagwort ***
  nt_RestApp = 41, // *** frei Schlagwortgruppe  ***
  nt_File = 42, // Datei auf Festplatte
  nt_FileGroup = 43, // Dateiordner
  nt_Image = 44, // Bildknoten
  nt_Country = 45, // Land
  nt_CountryGroup = 46, // Landergruppe
  nt_PrintDocument = 47, // PrintDokument
  nt_PDF = 48, // PDF Folder
  nt_SearchMask = 49, // Suchdefinition
  nt_SearchGroup = 50, // Suchgruppe
  nt_Workflow = 51, // Workflow
  nt_SearchValueGrp = 52, // Suchwertgruppe
  nt_InDesignT = 53, // Template
  nt_InDesignM = 54, // Master
  nt_Task = 55, // Aufgabe
  nt_InDesignB = 56, // InDesign Buch
  nt_Info = 57, // Info
  nt_Family = 58,
  nt_TSProduct = 59,
  nt_Datenblatt = 60, // Datenblatt
  nt_PDFOnDemand = 61, // PDF on Demand
  nt_Webroot = 62, //
  nt_Configuration = 63, //
  nt_Tabulator = 64, //
  nt_LogicGroup = 65 //
}
