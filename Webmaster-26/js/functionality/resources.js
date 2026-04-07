// Static resource data
const RESOURCES = [
  {
    "id": "cornerstones",
    "name": "Cornerstones",
    "category": "Housing",
    "description": "Provides affordable housing, homeless prevention, early childhood education, and workforce development services across Reston and the broader Fairfax County area.",
    "address": "11484 Washington Plaza W, Reston, VA 20190",
    "lat": 38.9609,
    "lng": -77.3472,
    "website": "https://www.cornerstonesva.org",
    "phone": "(703) 435-7777",
    "approved": true,
    "featured": true
  },
  {
    "id": "facets",
    "name": "FACETS",
    "category": "Crisis",
    "description": "Offers emergency shelter, transitional housing, food assistance, and case management for individuals and families facing homelessness in Fairfax County.",
    "address": "12011 Government Center Pkwy, Fairfax, VA 22035",
    "lat": 38.8534,
    "lng": -77.3569,
    "website": "https://www.facetscares.org",
    "phone": "(703) 385-7656",
    "approved": true,
    "featured": false
  },
  {
    "id": "nvfs",
    "name": "Northern Virginia Family Service (NVFS)",
    "category": "Health",
    "description": "Comprehensive human services organization offering mental health counseling, refugee resettlement, early childhood programs, and financial stability support across NoVA.",
    "address": "10455 White Granite Dr, Oakton, VA 22124",
    "lat": 38.8835,
    "lng": -77.3591,
    "website": "https://www.nvfs.org",
    "phone": "(703) 385-3400",
    "approved": true,
    "featured": true
  },
  {
    "id": "food-for-others",
    "name": "Food for Others",
    "category": "Food",
    "description": "One of NoVA's largest food pantries, distributing groceries to thousands of families weekly across Fairfax County and the City of Falls Church.",
    "address": "2938 Prosperity Ave, Fairfax, VA 22031",
    "lat": 38.8618,
    "lng": -77.2505,
    "website": "https://www.foodforothers.org",
    "phone": "(703) 207-9173",
    "approved": true,
    "featured": false
  },
  {
    "id": "lsnv",
    "name": "Legal Services of Northern Virginia (LSNV)",
    "category": "Legal",
    "description": "Free civil legal assistance for low-income residents covering housing, family law, immigration, consumer debt, and public benefits across the NoVA region.",
    "address": "6400 Arlington Blvd, Falls Church, VA 22042",
    "lat": 38.8808,
    "lng": -77.1736,
    "website": "https://www.lsnv.org",
    "phone": "(703) 534-4343",
    "approved": true,
    "featured": true
  },
  {
    "id": "britepaths",
    "name": "Britepaths",
    "category": "Education",
    "description": "Empowers low-income families in Fairfax County through financial literacy programs, workforce training, school supply drives, and emergency financial assistance.",
    "address": "3959 Pender Dr, Fairfax, VA 22030",
    "lat": 38.8476,
    "lng": -77.3241,
    "website": "https://www.britepaths.org",
    "phone": "(703) 273-8829",
    "approved": true,
    "featured": false
  },
  {
    "id": "loudoun-hunger-relief",
    "name": "Loudoun Hunger Relief",
    "category": "Food",
    "description": "Food pantry and nutrition program serving Loudoun County residents with weekly distributions, a mobile pantry, and summer meal programs for children.",
    "address": "606 S King St, Leesburg, VA 20175",
    "lat": 39.1087,
    "lng": -77.5636,
    "website": "https://www.loudounhungerrelief.org",
    "phone": "(703) 777-3427",
    "approved": true,
    "featured": false
  },
  {
    "id": "senior-services-alexandria",
    "name": "Senior Services of Alexandria",
    "category": "Senior Services",
    "description": "Provides home care, meals on wheels, transportation, caregiver support, and wellness programs helping Alexandria seniors live independently.",
    "address": "206 N Washington St, Alexandria, VA 22314",
    "lat": 38.8057,
    "lng": -77.0471,
    "website": "https://www.seniorservicesalex.org",
    "phone": "(703) 836-4414",
    "approved": true,
    "featured": false
  },
  {
    "id": "pathforward",
    "name": "PathForward",
    "category": "Crisis",
    "description": "Mental health crisis intervention, substance use counseling, and psychiatric rehabilitation services for adults and youth across Prince William County.",
    "address": "9301 Lee Ave, Manassas, VA 20110",
    "lat": 38.7512,
    "lng": -77.4755,
    "website": "https://www.pathforwardva.org",
    "phone": "(703) 792-7800",
    "approved": true,
    "featured": false
  },
  {
    "id": "ahc-inc",
    "name": "AHC Inc.",
    "category": "Housing",
    "description": "Develops and preserves affordable apartment communities across Arlington, Fairfax, and Alexandria, serving working families and individuals with mixed incomes.",
    "address": "2230 N Fairfax Dr, Arlington, VA 22201",
    "lat": 38.8830,
    "lng": -77.1058,
    "website": "https://www.ahcinc.org",
    "phone": "(703) 486-0626",
    "approved": true,
    "featured": false
  },
  {
    "id": "volunteer-fairfax",
    "name": "Volunteer Fairfax",
    "category": "Education",
    "description": "Connects residents with volunteer opportunities across Fairfax County, coordinating thousands of volunteers annually with nonprofits and community organizations.",
    "address": "10530 Page Ave, Fairfax, VA 22030",
    "lat": 38.8629,
    "lng": -77.3104,
    "website": "https://www.volunteerfairfax.org",
    "phone": "(703) 246-3460",
    "approved": true,
    "featured": false
  },
  {
    "id": "marys-center",
    "name": "Mary's Center",
    "category": "Health",
    "description": "Federally qualified health center offering primary care, behavioral health, dental, WIC, and social services to uninsured and underinsured residents in the DC metro area including NoVA.",
    "address": "2333 Ontario Rd NW, Washington, DC 20009",
    "lat": 38.9267,
    "lng": -77.0385,
    "website": "https://www.maryscenter.org",
    "phone": "(202) 483-8196",
    "approved": true,
    "featured": false
  }
];

async function fetchApprovedResources() {
  return RESOURCES.filter(r => r.approved);
}

async function fetchFeaturedResources(limit = 3) {
  return RESOURCES.filter(r => r.approved && r.featured).slice(0, limit);
}

async function submitResource(resource) {
  // For now, just log to console since we're using static data
  console.log("Resource submission (would be sent to backend):", resource);
  return { ...resource, id: Date.now().toString(), approved: false };
}

