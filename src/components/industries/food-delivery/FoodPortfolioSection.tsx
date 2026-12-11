import { IndustryPortfolioSection, type PortfolioProject } from '@/components/industries/shared/IndustryPortfolioSection';

const projects: PortfolioProject[] = [
  {
    name: 'Dineora',
    href: '/dineora',
    content: [
      { title: 'Challenge', description: 'Customers need one place to browse restaurants, place an order, and follow it to the door.' },
      { title: 'Solution', description: 'Dineora is a marketplace where discovery, checkout, and live tracking sit in one customer journey.' },
    ],
    image: '/images/industries/food-delivery/dineora-restaurant-dashboard-workspace.webp',
    imageAlt: 'Dineora food delivery app development portfolio marketplace operations dashboard',
  },
  {
    name: 'DishNexa',
    href: '/dish-nexa',
    content: [
      { title: 'Challenge', description: 'A cloud kitchen has to take orders online and keep preparation moving without a front-of-house floor.' },
      { title: 'Solution', description: 'DishNexa connects online ordering with kitchen boards so brands can prep and hand off from one system.' },
    ],
    image: '/images/industries/food-delivery/dishnexa-food-ordering-dashboard.webp',
    imageAlt: 'DishNexa food delivery app development portfolio with digital menu ordering',
  },
  {
    name: 'Restrova',
    href: '/restrova',
    content: [
      { title: 'Challenge', description: 'Restaurant teams juggle menus, tables, reservations, and staff across too many tools.' },
      { title: 'Solution', description: 'Restrova brings floor ops, menus, and schedules together so the restaurant runs from one platform.' },
    ],
    image: '/images/industries/food-delivery/restrova-restaurant-dashboard-setup.webp',
    imageAlt: 'Restrova food delivery app development portfolio with floor plan and table controls',
  },
];

export function FoodPortfolioSection() {
  return (
    <IndustryPortfolioSection
      id="food-work"
      theme="food"
      title="Our Food Delivery App Portfolio"
      description="Local delivery startups, cloud kitchens, and restaurant groups have used our food delivery app development services to build smart apps for their businesses. Take a look at our most recent projects to see what we’ve accomplished."
      projects={projects}
    />
  );
}
