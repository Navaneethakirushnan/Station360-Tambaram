
const routes = [
  {
    id: 1,
    name: 'Chennai Beach',
    mode: 'Suburban Train',
    direction: 'North',
    description: 'Suburban rail connectivity towards Chennai Beach through important stations.',
    via: ['Chromepet', 'Pallavaram', 'Guindy', 'Mambalam', 'Chennai Egmore'],
    duration: 'Varies by service'
  },
  {
    id: 2,
    name: 'Chengalpattu',
    mode: 'Suburban Train',
    direction: 'South',
    description: 'Suburban rail connectivity towards Chengalpattu.',
    via: ['Perungalathur', 'Vandalur', 'Urapakkam', 'Guduvancheri'],
    duration: 'Varies by service'
  },
  {
    id: 3,
    name: 'Chennai Central',
    mode: 'Bus',
    direction: 'North',
    description: 'Road connectivity towards Chennai Central and surrounding areas.',
    via: ['Chromepet', 'Guindy', 'Saidapet'],
    duration: 'Depends on traffic'
  },
  {
    id: 4,
    name: 'Chennai Airport',
    mode: 'Bus',
    direction: 'North',
    description: 'Road connectivity towards Chennai International Airport.',
    via: ['Pallavaram', 'Meenambakkam'],
    duration: 'Depends on traffic'
  },
  {
    id: 5,
    name: 'Chennai Metro Network',
    mode: 'Metro Connection',
    direction: 'North',
    description: 'Metro access through connecting road or suburban rail services.',
    via: ['Airport Metro Station'],
    duration: 'Depends on connection'
  },
  {
    id: 6,
    name: 'Mahabalipuram',
    mode: 'Bus',
    direction: 'East',
    description: 'Road connectivity towards the East Coast Road and Mahabalipuram region.',
    via: ['Medavakkam', 'Sholinganallur'],
    duration: 'Depends on traffic'
  }
];

export default routes;
