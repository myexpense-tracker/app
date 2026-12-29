/* er-config.js (public copy for the Receipt Capture app).
 * Generated from the form's categories. No fund list: International users type their fund number,
 * and the form checks it on import. Wording is neutral on purpose; account codes match the form.
 */
var ER_CONFIG = {
  version: '2026-12-29',
  types: {
    "us-personal": {
      "label": "US Personal",
      "baseCurrency": "USD",
      "receiptMin": 75,
      "allowTaxable": true,
      "mileageAcct": "6100",
      "mileageTaxAcct": "7200",
      "needs": null,
      "categories": {
        "1510": {
          "label": "Advance Repaid/Request",
          "tax": false,
          "seq": 500,
          "help": "Enter a positive number to request an advance, a negative number to repay an existing advance",
          "noCapture": true
        },
        "6100": {
          "label": "Travel Expenses",
          "tax": false,
          "seq": 10,
          "help": "<ul><li>Conference travel </li><li>Entry/exit permit</li><li>Work mileage (kilometers, miles)<ul><li>{The IRS rate covers fluids, fuel, inspection, insurance, maintenance, oil, repairs, taxes}</li></ul></li><li>Work travel (baggage fee/tip, fare, lodging, meal, toll)</li><li>Passport (fee, photo)</li><li>Rental vehicle (fee, fuel)</li><li>Residency fee</li><li>Transportation (to and from assignment)</li><li>Visa</li></ul> "
        },
        "6200": {
          "label": "Local Expenses",
          "tax": false,
          "seq": 30,
          "help": "<ul><li>Gift (hostess)</li><li>Hospitality (lodging, meal, meeting, room rental)</li><li>Printed material (booklet, leaflet)</li><li>Work website</li><li>Community programs (adult, children, educational, medical)</li><li>Community program book/material/supply</li><li>Photocopy/printing</li><li>Local contractor (not part of our org, work-related)</li></ul>"
        },
        "6250": {
          "label": "Partner/Investor Expenses",
          "tax": false,
          "seq": 40,
          "help": "<ul><li>Correspondence (card, envelope, paper)</li><li>Gift (thank you)</li><li>Hospitality (lodging, meal)</li><li>Newsletter</li><li>Photo</li><li>Postage/stamp</li><li>Postal box rental</li><li>Update card</li><li>Printer cartridge/ink/paper</li><li>Shipping cost</li><li>Supply (marker, paper, pencil, pen, stapler, staples, tape)</li> </ul>"
        },
        "6300": {
          "label": "Other Expenses",
          "tax": false,
          "seq": 50,
          "help": "<ul><li>ATM fee</li><li>Bank/credit union charge</li><li>Documented telephone call (card, cell, landline)</li><li>Driving license (foreign, international)</li><li>Equipment (under 25.00 dollars)</li><li>Worldview training for enrolled member&apos;s children</li><li>Hospitality (lodging, meal, meeting) to co-worker</li><li>International withdrawal fee</li><li>Office internet</li><li>Office rent</li><li>Office telephone </li><li>Office utilities (electricity, gas, oil, water)</li><li>Professional fee</li></ul>"
        },
        "6350": {
          "label": "Training-Literature",
          "tax": false,
          "seq": 60,
          "help": "<ul><li>Conference cost (lodging, meal, registration)</li><li>Education (graduate, on-line, professional)</li><li>Worldview training</li><li>Language helper (teacher, tutor)</li><li>Language school (fee, tuition)</li><li>Publication</li><li>Training book/material </li></ul>"
        },
        "6500": {
          "label": "Miscellaneous",
          "tax": false,
          "seq": 100,
          "help": "(this space left intentionally blank)"
        },
        "6610": {
          "label": "Insurance",
          "tax": false,
          "seq": 110,
          "help": "Health insurance"
        },
        "7200": {
          "label": "Children's Travel",
          "tax": true,
          "seq": 200,
          "help": "<ul><li>Conference cost (lodging, meal, registration, travel)</li><li>Entry/exit permit</li><li>Work travel (fare, lodging, luggage, meal)</li><li>Passport (fee, photo)</li><li>Residency fee</li><li>Visa</li><li>Visit to parents abroad </li></ul>"
        },
        "7300": {
          "label": "Children's Schooling",
          "tax": true,
          "seq": 210,
          "help": "<ul><li> Book</li><li>Equipment (computer, printer)</li><li>Exam (ACT, entrance, prep course, SAT)</li><li>Field trip</li><li>Furniture (chair, desk)</li><li>Lesson material</li><li>Room and board</li><li>Software</li><li>Sport (clothing, equipment, fee, trip)</li><li>Supply</li><li>Test/testing material</li><li>Travel (to school, from school)</li><li>Tuition</li><li>Uniform </li></ul>"
        },
        "7400": {
          "label": "Equipment",
          "tax": true,
          "seq": 220,
          "help": "<ul><li> Appliances (dishwasher, dryer, freezer, microwave, oven, refrigerator,   stove, vacuum, washer)</li><li>Study aid</li><li>Camera</li><li>Cassette player/recorder</li><li>Compact disk (CD) player</li><li>Computer</li><li>Digital video disk (DVD) player/recorder</li><li>Drive (flash, hard, thumb, usb)</li><li>Furniture</li><li>Hospitality aid</li><li>Iron</li><li>Kitchen appliances (coffee maker, electric kettle, electric knife, toaster)</li><li>Language aid</li><li>MP3 player</li><li>Paper shedder</li><li>Printer</li><li>Purifier (air, water)</li><li>Radio</li><li>Software</li><li>Tablet (iPad, iPod)</li><li>Telephone (cell, landline)</li><li>Television</li><li>Vehicle</li><li>Video cassette recorder/player (VCR) </li></ul>"
        },
        "7500": {
          "label": "Taxable Miscellaneous",
          "tax": true,
          "seq": 230,
          "help": "<ul><li> Foreign tax (council, income)</li><li>Intern education</li><li>Medical trip (approved)</li><li>Moving costs</li><li>Non-taxable expense (two - six month old)</li><li>Retreat (personal)</li><li>Tax preparation/software</li><li>Student conference for member&apos;s children (lodging, meal, registration)</li><li>Will </li></ul>"
        }
      }
    },
    "us-personal-alt": {
      "label": "US Personal (alternate)",
      "baseCurrency": "USD",
      "receiptMin": 75,
      "allowTaxable": true,
      "mileageAcct": "6100",
      "mileageTaxAcct": "7200",
      "needs": null,
      "categories": {
        "1510": {
          "label": "Advance Repaid/Request",
          "tax": false,
          "seq": 500,
          "help": "Enter a positive number to request an advance, a negative number to repay an existing advance",
          "noCapture": true
        },
        "6100": {
          "label": "Travel Expenses",
          "tax": false,
          "seq": 10,
          "help": "<ul><li>Conference travel </li><li>Entry/exit permit</li><li>Work mileage (kilometers, miles)<ul><li>{The IRS rate covers fluids, fuel, inspection, insurance, maintenance, oil, repairs, taxes}</li></ul></li><li>Work travel (baggage fee/tip, fare, lodging, meal, toll)</li><li>Passport (fee, photo)</li><li>Rental vehicle (fee, fuel)</li><li>Residency fee</li><li>Transportation (to and from assignment)</li><li>Visa</li></ul> "
        },
        "6200": {
          "label": "Local Expenses",
          "tax": false,
          "seq": 30,
          "help": "<ul><li>Gift (hostess)</li><li>Hospitality (lodging, meal, meeting, room rental)</li><li>Printed material (booklet, leaflet)</li><li>Work website</li><li>Community programs (adult, children, educational, medical)</li><li>Community program book/material/supply</li><li>Photocopy/printing</li><li>Local contractor (not part of our org, work-related)</li></ul>"
        },
        "6250": {
          "label": "Partner/Investor Expenses",
          "tax": false,
          "seq": 40,
          "help": "<ul><li>Correspondence (card, envelope, paper)</li><li>Gift (thank you)</li><li>Hospitality (lodging, meal)</li><li>Newsletter</li><li>Photo</li><li>Postage/stamp</li><li>Postal box rental</li><li>Update card</li><li>Printer cartridge/ink/paper</li><li>Shipping cost</li><li>Supply (marker, paper, pencil, pen, stapler, staples, tape)</li> </ul>"
        },
        "6300": {
          "label": "Other Expenses",
          "tax": false,
          "seq": 50,
          "help": "<ul><li>ATM fee</li><li>Bank/credit union charge</li><li>Documented telephone call (card, cell, landline)</li><li>Driving license (foreign, international)</li><li>Equipment (under 25.00 dollars)</li><li>Worldview training for enrolled member&apos;s children</li><li>Hospitality (lodging, meal, meeting) to co-worker</li><li>International withdrawal fee</li><li>Office internet</li><li>Office rent</li><li>Office telephone </li><li>Office utilities (electricity, gas, oil, water)</li><li>Professional fee</li></ul>"
        },
        "6350": {
          "label": "Training-Literature",
          "tax": false,
          "seq": 60,
          "help": "<ul><li>Conference cost (lodging, meal, registration)</li><li>Education (graduate, on-line, professional)</li><li>Worldview training</li><li>Language helper (teacher, tutor)</li><li>Language school (fee, tuition)</li><li>Publication</li><li>Training book/material </li></ul>"
        },
        "6500": {
          "label": "Miscellaneous",
          "tax": false,
          "seq": 100,
          "help": "(this space left intentionally blank)"
        },
        "6610": {
          "label": "Insurance",
          "tax": false,
          "seq": 110,
          "help": "Health insurance"
        },
        "7200": {
          "label": "Children's Travel",
          "tax": true,
          "seq": 200,
          "help": "<ul><li>Conference cost (lodging, meal, registration, travel)</li><li>Entry/exit permit</li><li>Work travel (fare, lodging, luggage, meal)</li><li>Passport (fee, photo)</li><li>Residency fee</li><li>Visa</li><li>Visit to parents abroad </li></ul>"
        },
        "7300": {
          "label": "Children's Schooling",
          "tax": true,
          "seq": 210,
          "help": "<ul><li> Book</li><li>Equipment (computer, printer)</li><li>Exam (ACT, entrance, prep course, SAT)</li><li>Field trip</li><li>Furniture (chair, desk)</li><li>Lesson material</li><li>Room and board</li><li>Software</li><li>Sport (clothing, equipment, fee, trip)</li><li>Supply</li><li>Test/testing material</li><li>Travel (to school, from school)</li><li>Tuition</li><li>Uniform </li></ul>"
        },
        "7400": {
          "label": "Equipment",
          "tax": true,
          "seq": 220,
          "help": "<ul><li> Appliances (dishwasher, dryer, freezer, microwave, oven, refrigerator,   stove, vacuum, washer)</li><li>Study aid</li><li>Camera</li><li>Cassette player/recorder</li><li>Compact disk (CD) player</li><li>Computer</li><li>Digital video disk (DVD) player/recorder</li><li>Drive (flash, hard, thumb, usb)</li><li>Furniture</li><li>Hospitality aid</li><li>Iron</li><li>Kitchen appliances (coffee maker, electric kettle, electric knife, toaster)</li><li>Language aid</li><li>MP3 player</li><li>Paper shedder</li><li>Printer</li><li>Purifier (air, water)</li><li>Radio</li><li>Software</li><li>Tablet (iPad, iPod)</li><li>Telephone (cell, landline)</li><li>Television</li><li>Vehicle</li><li>Video cassette recorder/player (VCR) </li></ul>"
        },
        "7500": {
          "label": "Taxable Miscellaneous",
          "tax": true,
          "seq": 230,
          "help": "<ul><li> Foreign tax (council, income)</li><li>Intern education</li><li>Medical trip (approved)</li><li>Moving costs</li><li>Non-taxable expense (two - six month old)</li><li>Retreat (personal)</li><li>Tax preparation/software</li><li>Student conference for member&apos;s children (lodging, meal, registration)</li><li>Will </li></ul>"
        }
      }
    },
    "us-project": {
      "label": "US Project",
      "baseCurrency": "USD",
      "receiptMin": 75,
      "allowTaxable": false,
      "mileageAcct": "6100",
      "mileageTaxAcct": "7200",
      "needs": "project",
      "categories": {
        "1510": {
          "label": "Advance Repaid/Request",
          "tax": false,
          "seq": 240,
          "help": "Enter a positive number to request an advance, a negative number to repay an existing advance",
          "noCapture": true
        },
        "6100": {
          "label": "Travel",
          "tax": false,
          "seq": 10,
          "help": ""
        },
        "6200": {
          "label": "Local Expenses",
          "tax": false,
          "seq": 30,
          "help": ""
        },
        "6250": {
          "label": "Partner/Investor Expenses",
          "tax": false,
          "seq": 50,
          "help": ""
        },
        "6300": {
          "label": "Other Expenses",
          "tax": false,
          "seq": 50,
          "help": ""
        },
        "6350": {
          "label": "Training-Literature",
          "tax": false,
          "seq": 60,
          "help": ""
        },
        "6400": {
          "label": "Office Rent-Storage",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6500": {
          "label": "Miscellaneous",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6600": {
          "label": "Telephone",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6720": {
          "label": "Department Salary",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6780": {
          "label": "Department Equipment",
          "tax": false,
          "seq": 100,
          "help": ""
        }
      }
    },
    "intl": {
      "label": "International",
      "baseCurrency": "USD",
      "receiptMin": 50,
      "allowTaxable": false,
      "mileageAcct": "6100",
      "mileageTaxAcct": "7200",
      "needs": "fund",
      "categories": {
        "1510": {
          "label": "Advance Repaid/Request",
          "tax": false,
          "seq": 240,
          "help": "Enter a positive number to request an advance, a negative number to repay an existing advance",
          "noCapture": true
        },
        "6100": {
          "label": "Adult Travel",
          "tax": false,
          "seq": 10,
          "help": ""
        },
        "6150": {
          "label": "Meetings / Hospitality",
          "tax": false,
          "seq": 20,
          "help": ""
        },
        "6200": {
          "label": "Photocopy-Printing - Letters",
          "tax": false,
          "seq": 30,
          "help": ""
        },
        "6250": {
          "label": "Office - Other Supply",
          "tax": false,
          "seq": 40,
          "help": ""
        },
        "6300": {
          "label": "Postage - Shipping",
          "tax": false,
          "seq": 50,
          "help": ""
        },
        "6350": {
          "label": "Conference / Training",
          "tax": false,
          "seq": 60,
          "help": ""
        },
        "6355": {
          "label": "Service / Consultation Fees",
          "tax": false,
          "seq": 70,
          "help": ""
        },
        "6360": {
          "label": "Software Service / License Fees",
          "tax": false,
          "seq": 80,
          "help": ""
        },
        "6400": {
          "label": "Office Rent-Storage",
          "tax": false,
          "seq": 90,
          "help": ""
        },
        "6500": {
          "label": "Miscellaneous",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6560": {
          "label": "Bank Charges / Fees",
          "tax": false,
          "seq": 110,
          "help": ""
        },
        "6600": {
          "label": "Telephone Calls / Fees",
          "tax": false,
          "seq": 110,
          "help": ""
        }
      }
    },
    "ca-personal": {
      "label": "Canada Personal",
      "baseCurrency": "CAD",
      "receiptMin": 0,
      "allowTaxable": true,
      "mileageAcct": "6100",
      "mileageTaxAcct": "7200",
      "needs": null,
      "categories": {
        "6090": {
          "label": "Information Letter",
          "tax": false,
          "seq": 0,
          "help": ""
        },
        "6100": {
          "label": "Travel",
          "tax": false,
          "seq": 10,
          "help": "Mileage should be specified per trip in the Mileage section of the form<br />Parking, Tolls, Lodging, and Meals can all be detailed here."
        },
        "6150": {
          "label": "Hospitality / Community",
          "tax": false,
          "seq": 20,
          "help": "Rates for hospitality:<br /><ul><li>$5 per person per BREAKFAST</li><li>$7 per person per LUNCH</li><li>$10 per person per DINNER/SUPPER</li><li>$7 per person per OVERNIGHT GUEST</li></ul><br />Be sure to specify whom you have served for all hospitality expenses"
        },
        "6170": {
          "label": "Flowers & Gifts",
          "tax": false,
          "seq": 30,
          "help": ""
        },
        "6200": {
          "label": "Print/Photocopy",
          "tax": false,
          "seq": 40,
          "help": ""
        },
        "6250": {
          "label": "Office & Other Supplies",
          "tax": false,
          "seq": 50,
          "help": ""
        },
        "6300": {
          "label": "Postage & Shipping",
          "tax": false,
          "seq": 60,
          "help": ""
        },
        "6310": {
          "label": "Adult Schooling",
          "tax": false,
          "seq": 70,
          "help": ""
        },
        "6315": {
          "label": "Children's Schooling",
          "tax": false,
          "seq": 80,
          "help": ""
        },
        "6350": {
          "label": "Training & Literature",
          "tax": false,
          "seq": 90,
          "help": ""
        },
        "6400": {
          "label": "Office Rent & Storage",
          "tax": false,
          "seq": 100,
          "help": ""
        },
        "6500": {
          "label": "Misc Non-Taxable",
          "tax": false,
          "seq": 110,
          "help": "(Please do not use unless needed)"
        },
        "6540": {
          "label": "Refunds / Reimbursements",
          "tax": false,
          "seq": 120,
          "help": ""
        },
        "6550": {
          "label": "Bank Fees",
          "tax": false,
          "seq": 130,
          "help": ""
        },
        "6560": {
          "label": "Advertising",
          "tax": false,
          "seq": 140,
          "help": ""
        },
        "6580": {
          "label": "Required Medical",
          "tax": false,
          "seq": 150,
          "help": ""
        },
        "6600": {
          "label": "Telephone",
          "tax": false,
          "seq": 170,
          "help": ""
        },
        "6610": {
          "label": "Insurance",
          "tax": false,
          "seq": 180,
          "help": ""
        },
        "6620": {
          "label": "Maintenance Agreement",
          "tax": false,
          "seq": 190,
          "help": ""
        },
        "6625": {
          "label": "Audit / Accounting",
          "tax": false,
          "seq": 200,
          "help": ""
        },
        "6630": {
          "label": "Registration",
          "tax": false,
          "seq": 210,
          "help": ""
        },
        "6640": {
          "label": "Information Technology Fees",
          "tax": false,
          "seq": 220,
          "help": ""
        },
        "6760": {
          "label": "Building Repair / Maintenance",
          "tax": false,
          "seq": 230,
          "help": ""
        },
        "6780": {
          "label": "Project / Dept Equipment",
          "tax": false,
          "seq": 240,
          "help": ""
        },
        "6785": {
          "label": "Project / Dept Equipment Repair",
          "tax": false,
          "seq": 250,
          "help": ""
        },
        "6800": {
          "label": "Professional Fees",
          "tax": false,
          "seq": 260,
          "help": ""
        },
        "6810": {
          "label": "Conference & Training",
          "tax": false,
          "seq": 270,
          "help": ""
        },
        "6820": {
          "label": "Retreat",
          "tax": false,
          "seq": 280,
          "help": ""
        },
        "6830": {
          "label": "International Conference",
          "tax": false,
          "seq": 290,
          "help": ""
        },
        "6850": {
          "label": "Set Up Allowance (non-taxable)",
          "tax": false,
          "seq": 300,
          "help": ""
        },
        "7100": {
          "label": "Housing & Utilities (taxable)",
          "tax": true,
          "seq": 400,
          "help": ""
        },
        "7200": {
          "label": "Child Travel (taxable)",
          "tax": true,
          "seq": 420,
          "help": "<ul><li>Conference cost (lodging, meal, registration, travel)</li><li>Entry/exit permit</li><li>Work travel (fare, lodging, luggage, meal)</li><li>Passport (fee, photo)</li><li>Residency fee</li><li>Visa</li><li>Visit to parents abroad </li></ul>"
        },
        "7210": {
          "label": "Adult Travel (taxable)",
          "tax": true,
          "seq": 430,
          "help": ""
        },
        "7250": {
          "label": "Taxable Equipment",
          "tax": true,
          "seq": 440,
          "help": ""
        },
        "7300": {
          "label": "Child Schooling (taxable)",
          "tax": true,
          "seq": 450,
          "help": ""
        },
        "7400": {
          "label": "College (taxable)",
          "tax": true,
          "seq": 460,
          "help": ""
        },
        "7500": {
          "label": "Miscellaneous Taxable",
          "tax": true,
          "seq": 470,
          "help": "(Please do not use unless needed)"
        },
        "7600": {
          "label": "Domestic Salary (taxable)",
          "tax": true,
          "seq": 480,
          "help": ""
        },
        "7700": {
          "label": "Medical Taxable",
          "tax": true,
          "seq": 490,
          "help": ""
        },
        "7800": {
          "label": "Set-up Allowance (taxable)",
          "tax": true,
          "seq": 500,
          "help": ""
        },
        "8000": {
          "label": "Advance Repaid/Request",
          "tax": false,
          "seq": 600,
          "help": "Enter a positive number to request an advance, a negative number to repay an existing advance",
          "noCapture": true
        }
      }
    }
  }
};
if (typeof module !== 'undefined') module.exports = ER_CONFIG;
