import fs from 'fs';
import path from 'path';
import MdxWrapper from '@/components/MdxWrapper';
import SearchBar from '@/components/SearchBar';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// For this project, we read the MDX file dynamically
async function getDocContent(slug: string) {
    const docsDir = path.join(process.cwd(), 'docs');
    const filePath = path.join(docsDir, \`\${slug}.mdx\`);
    
    try {
        if (fs.existsSync(filePath)) {
            return fs.readFileSync(filePath, 'utf8');
        }
    } catch (e) {
        console.error(e);
    }
    return null;
}

export default async function DocPage({ params }: { params: { slug: string } }) {
    const content = await getDocContent(params.slug);
    
    if (!content) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white">
            <nav className="border-b border-slate-200 bg-slate-50/80 backdrop-blur-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link href="/" className="font-bold text-xl text-indigo-600 flex items-center gap-2">
                        <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        DocAI
                    </Link>
                    <div className="w-96 hidden md:block">
                        <SearchBar />
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex gap-12">
                <aside className="w-64 shrink-0 hidden lg:block">
                    <div className="sticky top-24">
                        <h4 className="font-semibold text-slate-900 mb-4 uppercase tracking-wider text-sm">Documentation</h4>
                        <ul className="space-y-3">
                            <li><Link href="/docs/introduction" className={\`text-slate-600 hover:text-indigo-600 \${params.slug === 'introduction' ? 'font-semibold text-indigo-600' : ''}\`}>Introduction</Link></li>
                            <li><Link href="/docs/quickstart" className={\`text-slate-600 hover:text-indigo-600 \${params.slug === 'quickstart' ? 'font-semibold text-indigo-600' : ''}\`}>Quickstart</Link></li>
                            <li><Link href="/docs/components" className={\`text-slate-600 hover:text-indigo-600 \${params.slug === 'components' ? 'font-semibold text-indigo-600' : ''}\`}>Components</Link></li>
                        </ul>
                    </div>
                </aside>
                
                <div className="flex-1 max-w-3xl">
                    <div className="md:hidden mb-8">
                        <SearchBar />
                    </div>
                    <MdxWrapper source={content} />
                </div>
            </div>
        </main>
    );
}
