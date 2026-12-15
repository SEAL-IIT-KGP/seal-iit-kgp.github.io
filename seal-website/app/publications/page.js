import PublicationsClient from './PublicationsClient';
import { PAPERS, PATENTS } from '../../lib/seedData';
import { fetchSheet } from '../../lib/sheets';

export const metadata = { title: 'Publications – SEAL IIT Kharagpur' };
export const revalidate = 30;

async function getPubsData() {
  const [sheetsPapers, sheetsPatents] = await Promise.allSettled([
    fetchSheet('Papers'),
    fetchSheet('Patents'),
  ]);
  const papers = sheetsPapers.status === 'fulfilled' && sheetsPapers.value?.length
    ? sheetsPapers.value
    : PAPERS;
  const patents = sheetsPatents.status === 'fulfilled' && sheetsPatents.value?.length
    ? sheetsPatents.value
    : PATENTS;
  return { papers, patents };
}

export default async function PublicationsPage() {
  const { papers, patents } = await getPubsData();
  return <PublicationsClient papers={papers} patents={patents} />;
}
