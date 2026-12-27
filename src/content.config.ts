import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const devlog = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
    schema: z.object({
        title: z.string(),
        date: z.coerce.date()
    }),
});

const projects = defineCollection({
    loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
    schema: z.object({
        title: z.string(),
        summary: z.string(),
        stack: z.array(z.string()),
        repo: z.url().optional(),
        img: z.string().optional(),
        gallery: z.array(z.string()).optional(),
        
    }),
});
const docs = defineCollection({
    loader: glob ({pattern: '**/*.md', base: './src/content/docs'}),
    schema: z.object({
        title: z.string(),
        summary: z.string()

    })
})

export const collections = { devlog, projects, docs };