import { context, build } from 'esbuild'

const isWatch = process.argv.includes('--watch')

const options = {
  entryPoints: ['frontend/index.js'],
  bundle: true,
  outfile: 'public/application.js',
  format: 'esm',
  minify: !isWatch,
  sourcemap: isWatch,
}

if (isWatch) {
  const ctx = await context(options)
  await ctx.watch()
  console.log('Watching frontend...')
} else {
  await build(options)
}
