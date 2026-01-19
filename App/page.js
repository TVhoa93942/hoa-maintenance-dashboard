Great! app/layout.js is done. ✅

Last file: app/page.js
This is the big one with all your HOA data!
Step 1: Open a new file in TextEdit

Press Cmd + N for a new document
Make sure it's Plain Text (Format → Make Plain Text)


Step 2: Paste the code below
This is long — make sure you copy ALL of it from start to end:
js'use client';

import React, { useState, useMemo } from 'react';
import { Search, Filter, Building2, Wrench, Calendar, ChevronDown, X } from 'lucide-react';

const hoaData = {
  "tasks": [
    {"hoa": "337 EDOA", "taskType": "Back Flows", "details": "April", "month": "April"},
    {"hoa": "337 EDOA", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "337 EDOA", "taskType": "Fire Extinguisher Inspections", "details": "September Vendor: TRI-COUNTY FIRE PROTECTION", "month": "September"},
    {"hoa": "337 EDOA", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "337 EDOA", "taskType": "Termite Inspection", "details": "No contract, case by case. Vendor: New Generation", "month": ""},
    {"hoa": "400 Mar Vista", "taskType": "Back Flows", "details": "July", "month": "July"},
    {"hoa": "400 Mar Vista", "taskType": "Fire Extinguisher Inspections", "details": "June Vendor: CARLON'S FIRE EXTINGUISHER (June 27th, 9am-12pm)", "month": "June"},
    {"hoa": "400 Mar Vista", "taskType": "Fire Hydrant Inspections", "details": "January Vendor: Tri-County", "month": "January"},
    {"hoa": "400 Mar Vista", "taskType": "Storm Drains", "details": "September/October Patio Drain testing Vendor: Teo Silva", "month": "September"},
    {"hoa": "520 Lighthouse", "taskType": "Deck Inspection SB326", "details": "New development 2023", "month": ""},
    {"hoa": "520 Lighthouse", "taskType": "Boilers", "details": "Annually in July - JD Plumbing (10 total boilers, Homeowner Responsibility)", "month": "July"},
    {"hoa": "520 Lighthouse", "taskType": "AT&T Contract Renewal", "details": "February", "month": "February"},
    {"hoa": "520 Lighthouse", "taskType": "Elevator Inspections", "details": "Recently Built", "month": ""},
    {"hoa": "520 Lighthouse", "taskType": "Fire Extinguisher Inspections", "details": "Yes", "month": ""},
    {"hoa": "520 Lighthouse", "taskType": "Gates", "details": "Monthly Cloud Maintenance Vendor: CCOI Gate", "month": "Monthly"},
    {"hoa": "520 Lighthouse", "taskType": "Window Washing", "details": "May & November Vendor: Pacific Wave", "month": "May"},
    {"hoa": "Anchor Oaks", "taskType": "Fire Extinguisher Inspections", "details": "April Vendor: MONTEREY FIRE EXTINGUISHER, INC (4/24/2024)", "month": "April"},
    {"hoa": "Anchor Oaks", "taskType": "Fire Hydrant Inspections", "details": "April Vendor: MONTEREY FIRE EXTINGUISHER, INC (4/9/2024)", "month": "April"},
    {"hoa": "Anchor Oaks", "taskType": "Gutter Cleaning", "details": "December Vendor: Calhoun", "month": "December"},
    {"hoa": "Anchor Oaks", "taskType": "Roof Inspections/HVAC", "details": "August 20-22, 2024 Vendor: Slaton Roofing", "month": "August"},
    {"hoa": "Ashford Highlands", "taskType": "Clubhouse", "details": "No historical information", "month": ""},
    {"hoa": "Ashford Highlands", "taskType": "AT&T Contract Renewal", "details": "November", "month": "November"},
    {"hoa": "Ashford Highlands", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""},
    {"hoa": "Creekside", "taskType": "Back Flows", "details": "June Vendor: C&D", "month": "June"},
    {"hoa": "Creekside", "taskType": "Clubhouse", "details": "October Vendor: J&C Landscaping replaces door batteries", "month": "October"},
    {"hoa": "Creekside", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Creekside", "taskType": "Fire Extinguisher Inspections", "details": "June Vendor: CARLON'S FIRE EXTINGUISHER (6/3/2024). 52 extinguishers. Next inspection June 2025", "month": "June"},
    {"hoa": "Creekside", "taskType": "Gates", "details": "Maintenance per request Vendor: CCOI Gate", "month": ""},
    {"hoa": "Creekside", "taskType": "Pool Open/Closed", "details": "May 15th / October 31st heated pool Vendor: Bills Pool & Spa", "month": "May"},
    {"hoa": "Creekside", "taskType": "Roof Inspections/HVAC", "details": "June & December (2x/year)", "month": "June"},
    {"hoa": "Creekside", "taskType": "Storm Drains", "details": "June", "month": "June"},
    {"hoa": "Creekside", "taskType": "Tree Trimming", "details": "September - JA Tree Service. Aphid Maintenance June/July with Monterey Pest Control", "month": "September"},
    {"hoa": "Cypress Grove", "taskType": "Back Flows", "details": "May", "month": "May"},
    {"hoa": "Cypress Grove", "taskType": "Fire Extinguisher Inspections", "details": "October Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "October"},
    {"hoa": "Cypress Grove", "taskType": "Gutter Cleaning", "details": "October/November", "month": "October"},
    {"hoa": "Cypress Grove", "taskType": "Hydro Jetting", "details": "City of Marina does this", "month": ""},
    {"hoa": "Cypress Grove", "taskType": "Roof Inspections/HVAC", "details": "January", "month": "January"},
    {"hoa": "Cypress Grove", "taskType": "Storm Drains", "details": "October", "month": "October"},
    {"hoa": "Cypress Grove", "taskType": "Termite Inspection", "details": "Homeowner responsibility", "month": ""},
    {"hoa": "Cypress Grove", "taskType": "Tree Trimming", "details": "September", "month": "September"},
    {"hoa": "Cypress Park", "taskType": "Back Flows", "details": "May (Completed March 2024)", "month": "May"},
    {"hoa": "Cypress Park", "taskType": "Clubhouse", "details": "Monthly, 3rd Wednesday", "month": "Monthly"},
    {"hoa": "Cypress Park", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Cypress Park", "taskType": "Fire Extinguisher Inspections", "details": "April Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "April"},
    {"hoa": "Cypress Park", "taskType": "Gates", "details": "Quarterly (last done May) Vendor: CCOI Gate", "month": "Quarterly"},
    {"hoa": "Cypress Park", "taskType": "Gutter Cleaning", "details": "October/November", "month": "October"},
    {"hoa": "Cypress Park", "taskType": "Pool Open/Closed", "details": "Pool heater turned off 9/30/2024", "month": "September"},
    {"hoa": "Cypress Park", "taskType": "Pool Permits", "details": "March", "month": "March"},
    {"hoa": "Cypress Park", "taskType": "Roof Inspections/HVAC", "details": "After last rainfall", "month": ""},
    {"hoa": "Cypress Park", "taskType": "Storm Drains", "details": "October, every other year", "month": "October"},
    {"hoa": "Cypress Park", "taskType": "Termite Inspection", "details": "1 year contract, Last: August 2023 Vendor: New Generation", "month": "August"},
    {"hoa": "Cypress Park", "taskType": "Tree Trimming", "details": "September or October", "month": "September"},
    {"hoa": "Del Rey Chateaux", "taskType": "Deck Inspection SB326", "details": "Pending Bids", "month": ""},
    {"hoa": "Del Rey Chateaux", "taskType": "Back Flows", "details": "March Vendor: C&D", "month": "March"},
    {"hoa": "Del Rey Chateaux", "taskType": "Fire Extinguisher Inspections", "details": "Yes", "month": ""},
    {"hoa": "Del Rey Chateaux", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Del Rey Chateaux", "taskType": "Gutter Cleaning", "details": "January Vendor: Monterey Bay Window", "month": "January"},
    {"hoa": "Del Rey Chateaux", "taskType": "Hydro Jetting", "details": "August Vendor: Everclear Hydro-Jetting", "month": "August"},
    {"hoa": "Del Rey Chateaux", "taskType": "Storm Drains", "details": "Annual cleaning in August", "month": "August"},
    {"hoa": "Del Rey Chateaux", "taskType": "Termite Inspection", "details": "2 year contract, Last: January 2023 Vendor: New Generation", "month": "January"},
    {"hoa": "English Ave", "taskType": "Deck Inspection SB326", "details": "Last done in 2020 Vendor: B2R Consulting Group", "month": ""},
    {"hoa": "English Ave", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "English Ave", "taskType": "Fire Sprinkler Inspections", "details": "Annually in September Vendor: Sentry Alarm", "month": "September"},
    {"hoa": "English Ave", "taskType": "Fire Alarm Inspections", "details": "Annually in September Vendor: Sentry Alarm", "month": "September"},
    {"hoa": "Foam Street", "taskType": "Elevator Inspections", "details": "Last Service: 11/01 Vendor: Republic Elevator", "month": "November"},
    {"hoa": "Foam Street", "taskType": "Fire Extinguisher Inspections", "details": "December Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "December"},
    {"hoa": "Foam Street", "taskType": "Fire Sprinkler Inspections", "details": "5 year testing: January 2024 (Next: 2029) Vendor: Monterey Fire", "month": "January"},
    {"hoa": "Foam Street", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""},
    {"hoa": "Foam Street", "taskType": "Storm Drains", "details": "Annually in October Vendor: Swims Storm Water", "month": "October"},
    {"hoa": "Foam Street", "taskType": "Street Entrance Filter", "details": "May Vendor: Swims Storm Water", "month": "May"},
    {"hoa": "Foam Street", "taskType": "Window Washing", "details": "Quarterly Vendor: Monterey Bay Window Cleaning", "month": "Quarterly"},
    {"hoa": "Forest Grove", "taskType": "Clubhouse", "details": "No historical info / Cleaning done monthly", "month": "Monthly"},
    {"hoa": "Forest Grove", "taskType": "Fire Extinguisher Inspections", "details": "Only in Clubhouse, Vendor: Monterey Fire Extinguisher", "month": ""},
    {"hoa": "Forest Grove", "taskType": "Fire Hydrant Inspections", "details": "6 Hydrants Vendor: Monterey Fire Extinguisher", "month": ""},
    {"hoa": "Forest Grove", "taskType": "Storm Drains", "details": "September/October Patio Drain testing Vendor: Francisco at T&C", "month": "September"},
    {"hoa": "Forest Grove", "taskType": "Termite Inspection", "details": "No contract, case by case. Vendor: New Generation", "month": ""},
    {"hoa": "Gabilan Gardens", "taskType": "Back Flows", "details": "March", "month": "March"},
    {"hoa": "Gabilan Gardens", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Gabilan Gardens", "taskType": "Gates", "details": "Bi-Monthly Vendor: CCOI Gate", "month": "Bi-Monthly"},
    {"hoa": "Heritage Townhomes", "taskType": "Deck Inspection SB326", "details": "August 14, 2024 Vendor: MG Contractors (Every 9 years)", "month": "August"},
    {"hoa": "Heritage Townhomes", "taskType": "Fire Extinguisher Inspections", "details": "February Vendor: CARLON'S FIRE EXTINGUISHER (2/2/24, 1:30-3:30pm)", "month": "February"},
    {"hoa": "Heritage Townhomes", "taskType": "Gutter Cleaning", "details": "February Vendor: AME Construction", "month": "February"},
    {"hoa": "Heritage Townhomes", "taskType": "Termite Inspection", "details": "1 year contract, Last: May 2023 Vendor: New Generation", "month": "May"},
    {"hoa": "High Meadow Pines", "taskType": "Back Flows", "details": "April", "month": "April"},
    {"hoa": "High Meadow Pines", "taskType": "AT&T Contract Renewal", "details": "July (Only Account 1006)", "month": "July"},
    {"hoa": "High Meadow Pines", "taskType": "Gates", "details": "Maintenance per request Vendor: CCOI Gate", "month": ""},
    {"hoa": "High Meadow Pines", "taskType": "Retention Ponds/Drainage", "details": "September", "month": "September"},
    {"hoa": "Kimberly Place", "taskType": "Deck Inspection SB326", "details": "Completed 03/2023 Vendor: Axis Construction", "month": "March"},
    {"hoa": "Kimberly Place", "taskType": "Back Flows", "details": "July & August Vendor: Poe's Plumbing", "month": "July"},
    {"hoa": "Kimberly Place", "taskType": "Clubhouse", "details": "Handled by the Rental Side", "month": ""},
    {"hoa": "Kimberly Place", "taskType": "Fire Extinguisher Inspections", "details": "July & August Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "July"},
    {"hoa": "Kimberly Place", "taskType": "Fire Hydrant Inspections", "details": "July & August Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "July"},
    {"hoa": "Kimberly Place", "taskType": "Fire Sprinkler Inspections", "details": "Monterey Fire Tree Inspections August", "month": "August"},
    {"hoa": "Kimberly Place", "taskType": "Fire Alarm Inspections", "details": "July & August", "month": "July"},
    {"hoa": "Kimberly Place", "taskType": "Gutter Cleaning", "details": "October & November Vendor: Slaton & Sons", "month": "October"},
    {"hoa": "Kimberly Place", "taskType": "Hydro Jetting", "details": "April & October Buildings 15 & 17 Vendor: Poe's Plumbing", "month": "April"},
    {"hoa": "Kimberly Place", "taskType": "Pool Open/Closed", "details": "Coordinated by Taelor on rental side", "month": ""},
    {"hoa": "Kimberly Place", "taskType": "Roof Inspections/HVAC", "details": "October & November", "month": "October"},
    {"hoa": "Kimberly Place", "taskType": "Standpipe Inspection", "details": "July Vendor: Monterey Fire Extinguisher", "month": "July"},
    {"hoa": "Kimberly Place", "taskType": "Storm Drains", "details": "November 15th", "month": "November"},
    {"hoa": "Kimberly Place", "taskType": "Termite Inspection", "details": "3 year contract, Last: February 2023 Vendor: New Generation", "month": "February"},
    {"hoa": "Kimberly Place", "taskType": "Tree Trimming", "details": "September 26, 2024", "month": "September"},
    {"hoa": "Laguna Robles", "taskType": "Back Flows", "details": "April", "month": "April"},
    {"hoa": "Laguna Robles", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Laguna Robles", "taskType": "Roof Inspections/HVAC", "details": "Homeowner Responsibility", "month": ""},
    {"hoa": "Laguna Robles", "taskType": "Septic Tank", "details": "January & July Vendor: PSTS (Done 1/7/2025)", "month": "January"},
    {"hoa": "Laine Hill", "taskType": "Deck Inspection SB326", "details": "Completed 11/2021 Vendor: Axis Construction", "month": "November"},
    {"hoa": "Laine Hill", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Laine Hill", "taskType": "Fire Extinguisher Inspections", "details": "April Vendor: MONTEREY FIRE EXTINGUISHER, INC (4/15/2024)", "month": "April"},
    {"hoa": "Laine Hill", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Laine Hill", "taskType": "Fire Sprinkler Inspections", "details": "October Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "October"},
    {"hoa": "Laine Hill", "taskType": "Fire Alarm Inspections", "details": "February 6th, 2024 Vendor: First Alarm", "month": "February"},
    {"hoa": "Laine Hill", "taskType": "Hydro Jetting", "details": "April Vendor: Monterey Fire Extinguisher", "month": "April"},
    {"hoa": "Laine Hill", "taskType": "Termite Inspection", "details": "2 year contract, Last: February 2023 Vendor: New Generation", "month": "February"},
    {"hoa": "Macomber", "taskType": "Back Flows", "details": "Testing February 2024 by C&D", "month": "February"},
    {"hoa": "Macomber", "taskType": "AT&T Contract Renewal", "details": "April", "month": "April"},
    {"hoa": "Macomber", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""},
    {"hoa": "Macomber", "taskType": "Retention Ponds/Drainage", "details": "September Vendor: Bester Engineering", "month": "September"},
    {"hoa": "Macomber", "taskType": "Storm Drains", "details": "July Vendor: Bestor Engineers (Letter to homeowners needed)", "month": "July"},
    {"hoa": "Pacific Sands", "taskType": "Back Flows", "details": "March", "month": "March"},
    {"hoa": "Pacific Sands", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Pacific Sands", "taskType": "Fire Extinguisher Inspections", "details": "October Vendor: CARLON'S FIRE EXTINGUISHER (10/16/24, 10am-1pm)", "month": "October"},
    {"hoa": "Park Marina", "taskType": "Deck Inspection SB326", "details": "Completed 12/2021 Vendor: Axis Construction", "month": "December"},
    {"hoa": "Park Marina", "taskType": "Back Flows", "details": "July", "month": "July"},
    {"hoa": "Park Marina", "taskType": "Fire Extinguisher Inspections", "details": "October Vendor: TRI-COUNTY FIRE PROTECTION (2023 done November)", "month": "October"},
    {"hoa": "Park Marina", "taskType": "Termite Inspection", "details": "3 year contract, Last: February 2023 Vendor: New Generation", "month": "February"},
    {"hoa": "Pine Terrace", "taskType": "Deck Inspection SB326", "details": "October 02, 2024 Vendor: MG Contractors (Every 9 years)", "month": "October"},
    {"hoa": "Pine Terrace", "taskType": "Back Flows", "details": "May", "month": "May"},
    {"hoa": "Pine Terrace", "taskType": "AT&T Contract Renewal", "details": "September", "month": "September"},
    {"hoa": "Pine Terrace", "taskType": "Fire Extinguisher Inspections", "details": "April Vendor: MONTEREY FIRE EXTINGUISHER, INC (4/16/2024)", "month": "April"},
    {"hoa": "Pine Terrace", "taskType": "Gutter Cleaning", "details": "January Vendor: Jay's Handyman", "month": "January"},
    {"hoa": "Pine Terrace", "taskType": "Solar & Skylight Cleaning", "details": "May & November Vendor: Costline Window Cleaning", "month": "May"},
    {"hoa": "Pinnacles", "taskType": "AT&T Contract Renewal", "details": "December", "month": "December"},
    {"hoa": "Pinnacles", "taskType": "Fire Extinguisher Inspections", "details": "12 Extinguishers October Vendor: CARLON'S FIRE EXTINGUISHER", "month": "October"},
    {"hoa": "Pinnacles", "taskType": "Gates", "details": "Maintenance per request Vendor: CCOI Gate/R&S", "month": ""},
    {"hoa": "Pinnacles", "taskType": "Fire Risers Inspection", "details": "June - at all buildings (one in each building)", "month": "June"},
    {"hoa": "Quail Eight", "taskType": "Fire Extinguisher Inspections", "details": "Yes", "month": ""},
    {"hoa": "Quail Eight", "taskType": "Fire Hydrant Inspections", "details": "August Vendor: A&B Fire", "month": "August"},
    {"hoa": "Quail Eight", "taskType": "Termite Inspection", "details": "1 year contract, Last: June 2023 Vendor: New Generation", "month": "June"},
    {"hoa": "Quail Meadows", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""},
    {"hoa": "Quail Meadows", "taskType": "Retention Ponds/Drainage", "details": "September Vendor: Neil Engineering", "month": "September"},
    {"hoa": "Quail Meadows", "taskType": "Storm Drains", "details": "July Vendor: Neill Engineers", "month": "July"},
    {"hoa": "Quail Meadows", "taskType": "Vendor Gate Passes", "details": "December", "month": "December"},
    {"hoa": "Riverwood", "taskType": "Back Flows", "details": "April", "month": "April"},
    {"hoa": "Riverwood", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Riverwood", "taskType": "Gates", "details": "Maintenance per request Vendor: CCOI Gate", "month": ""},
    {"hoa": "Riverwood", "taskType": "Gutter Cleaning", "details": "November Vendor: Monterey Bay Window Cleaning", "month": "November"},
    {"hoa": "Riverwood", "taskType": "Pool Open/Closed", "details": "May 1st / October 31st Vendor: Bills Pool & Spa", "month": "May"},
    {"hoa": "San Joaquin Manor", "taskType": "Deck Inspection SB326", "details": "Every 9 years May 30/2024 MG Constructors", "month": "May"},
    {"hoa": "San Joaquin Manor", "taskType": "Back Flows", "details": "April Vendor: C&D Valve Cage: 2442", "month": "April"},
    {"hoa": "San Joaquin Manor", "taskType": "Fire Extinguisher Inspections", "details": "Yes", "month": ""},
    {"hoa": "San Joaquin Manor", "taskType": "Gates", "details": "No historical information", "month": ""},
    {"hoa": "San Pablo Square", "taskType": "Deck Inspection SB326", "details": "Need to review CC&Rs", "month": ""},
    {"hoa": "San Pablo Square", "taskType": "Back Flows", "details": "May Vendor: C&D", "month": "May"},
    {"hoa": "Sarella", "taskType": "Deck Inspection SB326", "details": "October 10, 2024 Vendor: CBI", "month": "October"},
    {"hoa": "Sarella", "taskType": "Fire Extinguisher Inspections", "details": "October Vendor: TRI-COUNTY FIRE PROTECTION", "month": "October"},
    {"hoa": "Sarella", "taskType": "Fire Alarm Inspections", "details": "September Vendor: Central Coast Alarm (Last: 2021)", "month": "September"},
    {"hoa": "Sarella", "taskType": "Termite Inspection", "details": "3 year contract, Last: April 2023 Vendor: New Generation", "month": "April"},
    {"hoa": "Sleepy Hollow/SHMWC", "taskType": "Back Flows", "details": "November", "month": "November"},
    {"hoa": "Sleepy Hollow/SHMWC", "taskType": "AT&T Contract Renewal", "details": "May", "month": "May"},
    {"hoa": "Sleepy Hollow/SHMWC", "taskType": "Fire Extinguisher Inspections", "details": "January Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "January"},
    {"hoa": "Sleepy Hollow/SHMWC", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""},
    {"hoa": "Sleepy Hollow/SHMWC", "taskType": "Generator System", "details": "August 6th Vendor: Ron from Onpoint Generator 831-375-1463", "month": "August"},
    {"hoa": "Sumaya", "taskType": "Deck Inspection SB326", "details": "August 1, 2024 Vendor: MG Contractors (Every 9 years)", "month": "August"},
    {"hoa": "Sumaya", "taskType": "AT&T Contract Renewal", "details": "September", "month": "September"},
    {"hoa": "Sumaya", "taskType": "Fire Extinguisher Inspections", "details": "May Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "May"},
    {"hoa": "Sumaya", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Sumaya", "taskType": "Fire Sprinkler Inspections", "details": "September Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "September"},
    {"hoa": "Sumaya", "taskType": "Fire Alarm Inspections", "details": "August 28th 2024 Vendor: Sentry Alarm", "month": "August"},
    {"hoa": "The Villas", "taskType": "Boilers", "details": "Annually in July JD Plumbing (5 total boilers)", "month": "July"},
    {"hoa": "The Villas", "taskType": "Elevator Inspections", "details": "Last Service: 10/01 Vendor: Republic Elevator", "month": "October"},
    {"hoa": "The Villas", "taskType": "Fire Extinguisher Inspections", "details": "February Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "February"},
    {"hoa": "The Villas", "taskType": "Fire Alarm Inspections", "details": "February Vendor: First Alarm", "month": "February"},
    {"hoa": "The Villas", "taskType": "Gates", "details": "Monthly Service Vendor: CCOI Gate", "month": "Monthly"},
    {"hoa": "The Villas", "taskType": "Window Washing", "details": "January and July", "month": "January"},
    {"hoa": "Union Ave", "taskType": "Fire Sprinkler Inspections", "details": "Semi Annually in September", "month": "September"},
    {"hoa": "Union Ave", "taskType": "Fire Alarm Inspections", "details": "September Vendor: California Fire Detection", "month": "September"},
    {"hoa": "Viejo Carmel", "taskType": "Deck Inspection SB326", "details": "May 30, 2024 Vendor: MG Contractors (Every 9 years)", "month": "May"},
    {"hoa": "Viejo Carmel", "taskType": "Back Flows", "details": "April", "month": "April"},
    {"hoa": "Viejo Carmel", "taskType": "AT&T Contract Renewal", "details": "November", "month": "November"},
    {"hoa": "Viejo Carmel", "taskType": "Elevator Inspections", "details": "Last Service: 10/01 Vendor: TK Elevators", "month": "October"},
    {"hoa": "Viejo Carmel", "taskType": "Fire Extinguisher Inspections", "details": "August Vendor: MONTEREY FIRE EXTINGUISHER, INC", "month": "August"},
    {"hoa": "Viejo Carmel", "taskType": "Fire Hydrant Inspections", "details": "Yes", "month": ""},
    {"hoa": "Viejo Carmel", "taskType": "Gates", "details": "Maintenance per request Vendor: R&S", "month": ""}
  ]
};

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export default function HOAMaintenanceDashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHOA, setSelectedHOA] = useState('All');
  const [selectedMonth, setSelectedMonth] = useState('All');
  const [selectedTaskType, setSelectedTaskType] = useState('All');
  const [hoaDropdownOpen, setHoaDropdownOpen] = useState(false);
  const [monthDropdownOpen, setMonthDropdownOpen] = useState(false);
  const [taskDropdownOpen, setTaskDropdownOpen] = useState(false);

  const hoas = useMemo(() => {
    const uniqueHoas = [...new Set(hoaData.tasks.map(t => t.hoa))].sort();
    return ['All', ...uniqueHoas];
  }, []);

  const taskTypes = useMemo(() => {
    const uniqueTypes = [...new Set(hoaData.tasks.map(t => t.taskType))].sort();
    return ['All', ...uniqueTypes];
  }, []);

  const filteredTasks = useMemo(() => {
    return hoaData.tasks.filter(task => {
      const matchesSearch = searchTerm === '' ||
        task.hoa.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.taskType.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.details.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesHOA = selectedHOA === 'All' || task.hoa === selectedHOA;
      const matchesMonth = selectedMonth === 'All' || task.month === selectedMonth;
      const matchesTaskType = selectedTaskType === 'All' || task.taskType === selectedTaskType;
      return matchesSearch && matchesHOA && matchesMonth && matchesTaskType;
    });
  }, [searchTerm, selectedHOA, selectedMonth, selectedTaskType]);

  const stats = useMemo(() => {
    const uniqueHoas = new Set(filteredTasks.map(t => t.hoa)).size;
    const uniqueTaskTypes = new Set(filteredTasks.map(t => t.taskType)).size;
    return { hoas: uniqueHoas, tasks: filteredTasks.length, types: uniqueTaskTypes };
  }, [filteredTasks]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedHOA('All');
    setSelectedMonth('All');
    setSelectedTaskType('All');
  };

  const hasActiveFilters = searchTerm || selectedHOA !== 'All' || selectedMonth !== 'All' || selectedTaskType !== 'All';

  const Dropdown = ({ label, value, options, isOpen, setIsOpen, onSelect, icon: Icon }) => (
    <div className="relative">
      <button onClick={() => setIsOpen(!isOpen)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', minWidth: '180px', justifyContent: 'space-between', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Icon size={16} style={{ color: '#6b7280' }} />
          <span style={{ fontSize: '14px', color: '#6b7280' }}>{label}:</span>
          <span style={{ fontSize: '14px', fontWeight: 500, color: '#1f2937', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{value}</span>
        </div>
        <ChevronDown size={16} style={{ color: '#9ca3af', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
      </button>
      {isOpen && (
        <>
          <div style={{ position: 'fixed', inset: 0, zIndex: 10 }} onClick={() => setIsOpen(false)} />
          <div style={{ position: 'absolute', top: '100%', left: 0, marginTop: '4px', width: '256px', backgroundColor: 'white', border: '1px solid #e5e7eb', borderRadius: '8px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', zIndex: 20, maxHeight: '256px', overflowY: 'auto' }}>
            {options.map(option => (
              <button key={option} onClick={() => { onSelect(option); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '10px 16px', fontSize: '14px', backgroundColor: value === option ? '#dbeafe' : 'transparent', color: value === option ? '#1d4ed8' : '#374151', fontWeight: value === option ? 500 : 400, border: 'none', cursor: 'pointer' }}>{option}</button>
            ))}
          </div>
        </>
      )}
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f8fafc, #eff6ff)', padding: '24px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>HOA Maintenance Dashboard</h1>
          <p style={{ color: '#6b7280' }}>Search and filter maintenance tasks across all properties</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f3f4f6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '12px', backgroundColor: '#dbeafe', borderRadius: '8px' }}><Building2 size={24} style={{ color: '#2563eb' }} /></div>
              <div><p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>{stats.hoas}</p><p style={{ fontSize: '14px', color: '#6b7280' }}>HOAs</p></div>
            </div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f3f4f6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '12px', backgroundColor: '#dcfce7', borderRadius: '8px' }}><Wrench size={24} style={{ color: '#16a34a' }} /></div>
              <div><p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>{stats.tasks}</p><p style={{ fontSize: '14px', color: '#6b7280' }}>Tasks</p></div>
            </div>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f3f4f6' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ padding: '12px', backgroundColor: '#f3e8ff', borderRadius: '8px' }}><Calendar size={24} style={{ color: '#9333ea' }} /></div>
              <div><p style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>{stats.types}</p><p style={{ fontSize: '14px', color: '#6b7280' }}>Task Types</p></div>
            </div>
          </div>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f3f4f6', padding: '20px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '16px' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '300px' }}>
              <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
              <input type="text" placeholder="Search HOAs, tasks, vendors, or details..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', paddingLeft: '40px', paddingRight: '16px', paddingTop: '10px', paddingBottom: '10px', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', outline: 'none' }} />
            </div>
            <Dropdown label="HOA" value={selectedHOA} options={hoas} isOpen={hoaDropdownOpen} setIsOpen={setHoaDropdownOpen} onSelect={setSelectedHOA} icon={Building2} />
            <Dropdown label="Month" value={selectedMonth} options={['All', ...months, 'Monthly', 'Quarterly', 'Bi-Monthly']} isOpen={monthDropdownOpen} setIsOpen={setMonthDropdownOpen} onSelect={setSelectedMonth} icon={Calendar} />
            <Dropdown label="Task" value={selectedTaskType} options={taskTypes} isOpen={taskDropdownOpen} setIsOpen={setTaskDropdownOpen} onSelect={setSelectedTaskType} icon={Wrench} />
            {hasActiveFilters && (<button onClick={clearFilters} style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '10px 12px', fontSize: '14px', color: '#dc2626', backgroundColor: 'transparent', border: 'none', borderRadius: '8px', cursor: 'pointer' }}><X size={16} />Clear</button>)}
          </div>
        </div>
        <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', border: '1px solid #f3f4f6', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ backgroundColor: '#f9fafb', borderBottom: '1px solid #f3f4f6' }}>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>HOA</th>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>Task Type</th>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>Schedule</th>
                  <th style={{ textAlign: 'left', padding: '16px 24px', fontSize: '14px', fontWeight: 600, color: '#4b5563' }}>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredTasks.length === 0 ? (
                  <tr><td colSpan={4} style={{ padding: '48px 24px', textAlign: 'center', color: '#6b7280' }}><div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}><Filter size={32} style={{ color: '#d1d5db' }} /><p>No tasks match your filters</p><button onClick={clearFilters} style={{ color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer', fontSize: '14px' }}>Clear filters</button></div></td></tr>
                ) : (
                  filteredTasks.map((task, index) => (
                    <tr key={index} style={{ borderBottom: '1px solid #f9fafb' }}>
                      <td style={{ padding: '16px 24px' }}><span style={{ fontWeight: 500, color: '#1f2937' }}>{task.hoa}</span></td>
                      <td style={{ padding: '16px 24px' }}><span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 10px', borderRadius: '9999px', fontSize: '12px', fontWeight: 500, backgroundColor: '#dbeafe', color: '#1d4ed8' }}>{task.taskType}</span></td>
                      <td style={{ padding: '16px 24px' }}>{task.month ? (<span style={{ display: 'inline-flex', alignItems: 'center', padding: '4px 10px', borderRadius: '9999px', fontSize: '12px', fontWeight: 500, backgroundColor: '#dcfce7', color: '#15803d' }}>{task.month}</span>) : (<span style={{ color: '#9ca3af', fontSize: '14px' }}>—</span>)}</td>
                      <td style={{ padding: '16px 24px', fontSize: '14px', color: '#4b5563', maxWidth: '400px' }}>{task.details}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {filteredTasks.length > 0 && (<div style={{ padding: '16px 24px', borderTop: '1px solid #f3f4f6', backgroundColor: '#f9fafb' }}><p style={{ fontSize: '14px', color: '#6b7280' }}>Showing <span style={{ fontWeight: 500, color: '#374151' }}>{filteredTasks.length}</span> tasks</p></div>)}
        </div>
      </div>
    </div>
  );
}