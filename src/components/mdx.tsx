import type { ComponentProps } from 'react'

// MDX element styling, matched to the site's Tailwind/gray design language.
export const mdxComponents = {
  h1: (props: ComponentProps<'h1'>) => (
    <h1 className="mt-10 text-3xl font-bold" {...props} />
  ),
  h2: (props: ComponentProps<'h2'>) => (
    <h2 className="mt-10 text-2xl font-bold" {...props} />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 className="mt-8 text-xl font-bold" {...props} />
  ),
  p: (props: ComponentProps<'p'>) => (
    <p className="mt-5 leading-7 text-gray-700 dark:text-gray-300" {...props} />
  ),
  ul: (props: ComponentProps<'ul'>) => (
    <ul className="mt-5 list-disc space-y-1.5 pl-5 leading-7 text-gray-700 dark:text-gray-300" {...props} />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol className="mt-5 list-decimal space-y-1.5 pl-5 leading-7 text-gray-700 dark:text-gray-300" {...props} />
  ),
  a: (props: ComponentProps<'a'>) => (
    <a
      className="rounded-sm font-medium text-gray-900 underline underline-offset-2 hover:text-gray-600 dark:text-white dark:hover:text-gray-300"
      {...props}
    />
  ),
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      className="mt-6 border-l-4 border-gray-200 pl-4 italic text-gray-600 dark:border-gray-700 dark:text-gray-400"
      {...props}
    />
  ),
  // tabIndex lets keyboard users scroll wide code blocks.
  pre: (props: ComponentProps<'pre'>) => (
    <pre
      tabIndex={0}
      className="mt-6 overflow-x-auto rounded-xl bg-gray-900 p-4 dark:bg-gray-900 dark:ring-1 dark:ring-gray-800 text-sm leading-6 text-gray-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit"
      {...props}
    />
  ),
  code: (props: ComponentProps<'code'>) => (
    <code className="rounded bg-gray-100 px-1.5 py-0.5 text-[0.9em] text-gray-900 dark:bg-gray-800 dark:text-gray-100" {...props} />
  ),
}
