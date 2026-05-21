import { createAgencyScenario, listAgencyScenarios } from '../src/data/agencyScenarios.js';
import { writeDatabase } from '../src/store/database.js';

async function main() {
  const slug = process.argv[2];

  if (!slug || slug === '--list') {
    listAgencyScenarios().forEach((scenario, index) => {
      console.log(`${index + 1}. ${scenario.slug} - ${scenario.name}`);
    });
    return;
  }

  const data = createAgencyScenario(slug);
  await writeDatabase(data);
  console.log(`Loaded scenario: ${slug}`);
  console.log(`Company: ${data.settings.company_name}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
