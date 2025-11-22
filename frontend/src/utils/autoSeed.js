// Auto-seed script - can be called from browser console or on page load
import { seedDatabase } from './seedDatabase';

// Function to seed database (can be called from browser console)
window.seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    await seedDatabase();
    console.log('✅ Database seeding completed!');
    alert('Database seeded successfully! Refresh the page to see the questions.');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    alert('Error seeding database. Check console for details.');
  }
};

// Auto-seed on page load if localStorage flag is set
if (typeof window !== 'undefined' && localStorage.getItem('autoSeed') === 'true') {
  seedDatabase()
    .then(() => {
      console.log('✅ Auto-seed completed!');
      localStorage.removeItem('autoSeed');
    })
    .catch((error) => {
      console.error('❌ Auto-seed error:', error);
    });
}

