# Manan ur Rehman · Portfolio

## Update the downloadable résumé

Every **Download CV** button and **View CV** link uses one public PDF.

1. Rename your updated PDF to `Manan-ur-Rehman-CV.pdf`. Keep the capitalization and use a single `.pdf` extension.
2. In GitHub, select the branch you want to update and open the `public` folder.
3. Choose **Add file → Upload files** and upload the PDF over the existing file. The resulting repository path should be `public/Manan-ur-Rehman-CV.pdf`.
4. Commit the replacement. If you use a pull request, merge it into the deployment branch when ready.
5. After that branch deploys, open the site and test **View CV** and **Download CV**. The production site only changes when the production branch is deployed.

The file is publicly accessible. Upload only information you intend to share. The printable web profile is generated separately from the portfolio data. Editing that profile will not overwrite the uploaded PDF.

## Local preview

Run `npm ci` and `npm run dev` from the repo root. To test a résumé locally, replace the same file in `public/`. No code changes are required.

Run `npx tsc --noEmit` and `npm run build` to check the app, then `npm run preview` to inspect the production build.
