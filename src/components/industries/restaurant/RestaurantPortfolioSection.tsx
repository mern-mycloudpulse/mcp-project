import { IndustryPortfolioSection, type PortfolioProject } from '@/components/industries/shared/IndustryPortfolioSection';
import { restaurantPortfolio } from '@/data/industries/restaurantPage';

const projects: PortfolioProject[] = [
  {
    name: 'Restrova',
    href: '/restrova',
    content: [
      { title: 'Challenge', description: 'Restaurant teams need to coordinate menus, tables, reservations, and staff without splitting daily work across disconnected tools.' },
      { title: 'Solution', description: 'Restrova brings restaurant operations, menus, and schedules together in one management platform.' },
    ],
    image: '/images/industries/food-delivery/restrova-restaurant-dashboard-setup.webp',
    imageAlt: 'Restrova restaurant floor and table management dashboard',
  },
  {
    name: 'DishNexa',
    href: '/dish-nexa',
    content: [
      { title: 'Challenge', description: 'Cloud kitchens need to accept online orders and coordinate preparation and handoff without a traditional front-of-house team.' },
      { title: 'Solution', description: 'DishNexa connects online ordering with kitchen boards to keep preparation and order handoff in one workflow.' },
    ],
    image: '/images/industries/food-delivery/dishnexa-food-ordering-dashboard.webp',
    imageAlt: 'DishNexa online menu and ordering web experience',
  },
  {
    name: 'Dineora',
    href: '/dineora',
    content: [
      { title: 'Challenge', description: 'Customers need one place to browse restaurants, place an order, and follow it to the door.' },
      { title: 'Solution', description: 'Dineora is a marketplace where discovery, checkout, and live tracking sit in one customer journey.' },
    ],
    image: '/images/industries/food-delivery/dineora-restaurant-dashboard-workspace.webp',
    imageAlt: 'Dineora food marketplace operations dashboard',
  },
];

export function RestaurantPortfolioSection() {
  return (
    <IndustryPortfolioSection
      id="restaurant-work"
      theme="food"
      {...restaurantPortfolio}
      projects={projects}
    />
  );
}
