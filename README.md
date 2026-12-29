# JuiceBox Landing Page

Static site for JuiceBox on iPhone and iPad.

- [Landing page](https://juicebox.mcsoftware.dev/)
- [Support](https://juicebox.mcsoftware.dev/#support)
- [Privacy policy](https://juicebox.mcsoftware.dev/privacy.html)
- [Terms and conditions](https://juicebox.mcsoftware.dev/terms.html)
- [App Store](https://apps.apple.com/app/apple-store/id6754861521)

## GitHub Pages

Publish the repository root from the `main` branch. No build step is needed.

- Set the Pages custom domain to `juicebox.mcsoftware.dev`. Keep the same hostname in `CNAME`.
- In the `mcsoftware.dev` DNS zone, point the `juicebox` CNAME record to `mcomisso.github.io`.
- Enable HTTPS enforcement once the certificate is ready.
- Verify the four site links above and the contact email after deployment. Keep the policy and terms paths in sync with the links in the app.

## Local preview

Open `index.html` in a browser. The three HTML pages share `imagebox.png` and use relative links to one another.

## License

See [LICENSE](LICENSE).
