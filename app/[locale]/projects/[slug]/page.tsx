import { ProjectPage } from '@/components/industry/Site';
import { projects } from '@/components/industry/site-data';
export function generateStaticParams(){return projects.map(({slug})=>({slug}))}
export default async function Page({params}:{params:Promise<{slug:string}>}){return <ProjectPage slug={(await params).slug}/>}
