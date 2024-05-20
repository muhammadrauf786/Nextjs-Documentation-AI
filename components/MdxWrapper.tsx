import { MDXRemote } from 'next-mdx-remote/rsc';
import React from 'react';

// Custom components that can be used inside MDX files
const components = {
    h1: (props: any) => <h1 className="text-4xl font-extrabold text-slate-900 mb-6" {...props} />,
    h2: (props: any) => <h2 className="text-2xl font-bold text-slate-800 mt-8 mb-4 border-b pb-2" {...props} />,
    h3: (props: any) => <h3 className="text-xl font-bold text-slate-800 mt-6 mb-3" {...props} />,
    p: (props: any) => <p className="text-slate-600 leading-relaxed mb-4 text-lg" {...props} />,
    a: (props: any) => <a className="text-indigo-600 hover:text-indigo-800 underline decoration-indigo-300 underline-offset-2" {...props} />,
    code: (props: any) => <code className="bg-slate-100 text-rose-500 px-1.5 py-0.5 rounded-md font-mono text-sm" {...props} />,
    pre: (props: any) => (
        <pre className="bg-slate-900 text-slate-50 p-4 rounded-xl overflow-x-auto mb-6 shadow-inner" {...props}>
            {props.children}
        </pre>
    ),
    ul: (props: any) => <ul className="list-disc list-inside text-slate-600 mb-4 space-y-2 text-lg" {...props} />,
    li: (props: any) => <li {...props} />,
    blockquote: (props: any) => (
        <blockquote className="border-l-4 border-indigo-500 pl-4 italic text-slate-700 bg-indigo-50 py-2 pr-4 rounded-r-lg my-6" {...props} />
    ),
};

export default function MdxWrapper({ source }: { source: string }) {
    return (
        <article className="prose prose-slate max-w-none">
            <MDXRemote source={source} components={components} />
        </article>
    );
}
