export const SAMPLE_COMPLAINTS = [
  {
    id: "sample-1",
    title: "Paracetamol API Assay Purity Failure (API QA)",
    type: "API - Assay Failure",
    badge: "OOS Critical",
    text: `URGENT QUALITY ALERT & COMPLAINT REPORT
From: Apex Pharmaceuticals Ltd (Quality Control Division)
To: AIVOA Fine Chemicals API Facility
Date: 2026-07-28
Facility Code: APX-QA-9021

Product: Paracetamol Active Pharmaceutical Ingredient (Micronized USP Grade)
Batch Number: PAR-API-99420
Manufacturing Date: 2026-03-10
Expiry Date: 2029-03-09
Quantity Affected: 250.0 kg (Bulk Fiber Drums)

COMPLAINT DESCRIPTION:
During receiving incoming QC testing at our tablet manufacturing site, Batch PAR-API-99420 yielded an Assay value of 96.8% (Specification requirement: 98.0% - 101.0% on dried basis per USP monograph). Related substances peak at RRT 0.82 exceeded the 0.15% limit at 0.42%. 

Initial Severity: Critical
Priority: High`
  },
  {
    id: "sample-2",
    title: "Amoxicillin 500mg Tablet Discoloration (FDF QA)",
    type: "FDF - Physical Defect",
    badge: "Major Quality",
    text: `CUSTOMER COMPLAINT INTAKE REPORT
Received From: St. Jude Regional Hospital Central Pharmacy
Contact Person: Dr. Sarah Jenkins (Head Pharmacist)
Customer Code: HOSP-SJH-883
Date: 2026-07-27

Product Name: Amoxicillin Trihydrate 500mg Oral Capsules (FDF)
Batch Number: AMX-CAP-40291
Manufacturing Date: 2026-01-15
Expiry Date: 2028-01-14
Quantity Affected: 1500 Bottles (100 caps/bottle)

COMPLAINT DETAILS:
Nursing staff reported brown spots and yellow discoloration on capsules from blister strips inside Lot AMX-CAP-40291. Humidity sensors in the storage ward showed standard 45% RH. This represents a potential chemical instability or blister seal leak.

Initial Severity: Major
Priority: High`
  },
  {
    id: "sample-3",
    title: "Metformin HCl Packaging Blister Seal Defect",
    type: "FDF - Packaging",
    badge: "Major Packaging",
    text: `DISTRIBUTOR DEFECT NOTICE
Customer Name: MedSupply Global Distribution Corp
Contact: Marcus Vance (Supply Chain QA Lead)
Customer Code: DIST-MSG-1042

Product: Metformin HCl 850mg Extended Release Tablets
Batch Number: MET-ER-88123
Manufacturing Date: 2026-02-01
Expiry Date: 2028-01-31
Quantity Affected: 85.0 kg / 450 Cartons

DESCRIPTION:
Inspection of pallet #12 revealed improper heat-sealing on the aluminum foil blister backing for Batch MET-ER-88123. 14% of inspected blisters showed channel leaks along the pocket edge, risking product oxidation and moisture ingress.

Initial Severity: Major
Priority: Medium`
  },
  {
    id: "sample-4",
    title: "Insulin Vial Foreign Particle Contamination",
    type: "FDF Injectable - Critical",
    badge: "Critical Parenteral",
    text: `CRITICAL MEDICAL COMPLAINT NOTICE
Facility: Metro Health Diabetes Care Center
Customer Name: Metro Health System
Contact Person: Dr. Aris Thorne
Customer Code: MHS-DIAB-001

Product: Recombinant Human Insulin 100 IU/ml Vial (FDF Injectable)
Batch Number: INS-INJ-77002
Manufacturing Date: 2026-05-12
Expiry Date: 2027-05-11
Quantity Affected: 200 Vials

COMPLAINT DESCRIPTION:
During pre-administration inspection under light booth, clinic nurses observed visible floating white translucent particles in 3 unopened 10ml vials of Lot INS-INJ-77002. Product must be sterile and free from visible particulate matter per USP <790>.

Initial Severity: Critical
Priority: High`
  }
];
