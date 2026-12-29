# Licensing and third-party notices

**Project license:** MIT  
**Copyright notice:** Copyright (c) 2026 Steven Keefe  
**Audit baseline:** `main` at `8e1796397da6bda1cf4e110c13ee291fadc05fcb`  
**Audit date:** 29 December 2026

## Project license

The root [LICENSE](../LICENSE) file contains the MIT License. The `license` field in `package.json` also declares MIT.

The MIT license is permissive: it allows use, modification, distribution, sublicensing, and sale, provided the required copyright and permission notice is included with copies or substantial portions of the software. It provides the software without warranty.

The `private: true` field in `package.json` prevents accidental publication of this application as an npm package. It does not make the GitHub repository private and does not replace or cancel the root license.

The MIT notice applies to the project material that the project owner has the rights to license. It does not relicense third-party dependencies, third-party fonts, or other material whose rights belong to someone else. MIT also does not grant rights to use third-party trademarks.

## Dependency metadata snapshot

A metadata review of `package-lock.json` at the audit baseline found **815 package records** and no package records without a declared `license` field. The metadata included these license identifiers:

| License metadata | Package records |
|---|---:|
| MIT | 664 |
| Apache-2.0 | 49 |
| ISC | 43 |
| BSD-3-Clause | 16 |
| BlueOak-1.0.0 | 13 |
| BSD-2-Clause | 10 |
| LGPL-3.0-or-later (single identifier) | 10 |
| Apache/LGPL/MIT compound identifiers | 4 |
| MIT OR CC0-1.0 | 2 |
| CC-BY-4.0 | 1 |
| AFL-2.1 OR BSD-3-Clause | 1 |
| 0BSD | 1 |

This is a **lockfile metadata inventory**, not a legal opinion or a substitute for checking the actual license files and distribution obligations of each dependency. Composite identifiers are retained as package metadata; they should not be interpreted as a single uniform license for the whole application.

### Items requiring attention before binary distribution

- The lockfile includes optional platform-specific `@img/sharp-libvips-*` packages marked `LGPL-3.0-or-later`, plus optional Sharp platform packages with compound Apache/LGPL metadata. These entries are optional dependencies in the audited lockfile. Confirm which binaries are actually included in each release and satisfy the applicable notice and source/relinking requirements before distributing a packaged desktop or mobile build.
- `caniuse-lite` reports `CC-BY-4.0` metadata. Review its attribution requirements if the data itself is redistributed.
- `json-schema` reports `AFL-2.1 OR BSD-3-Clause`; preserve the applicable upstream license information.
- Other dependency licenses and notices remain with their respective upstream packages. Do not assume that the root MIT file replaces them.

## Fonts and visual assets

The application imports **Inter** and **DM Serif Display** through `next/font/google` in `src/app/layout.tsx`.

- Inter's upstream Google Fonts record identifies the family as SIL Open Font License 1.1.
- The DM Fonts project states that its DM Serif families are licensed under the SIL Open Font License.
- The Google Fonts repository instructs users to inspect the license file for each family; not every family in the wider collection necessarily uses the same license.

When font software is bundled or redistributed, retain the applicable font copyright and OFL notice. Do not place font software under the project's MIT license. Review the exact font-family notices used by the build before creating downloadable installers.

The Avenra logo and brand artwork are project assets. Their ownership and intended reuse should be kept distinct from third-party fonts and dependency notices. The project name and logo should not be treated as permission to imply endorsement or affiliation.

## Distribution checklist

Before publishing an `.ipa`, `.apk`, `.dmg`, `.exe`, or other downloadable package:

1. Generate a production dependency inventory from the exact release lockfile.
2. Inspect the license text shipped by each production and bundled optional dependency.
3. Identify which optional native binaries are actually included for the target platform.
4. Include required third-party copyright and license notices in the package or an accompanying notices file.
5. Review font notices for the exact Inter and DM Serif Display assets included in the build.
6. Record the source version and release artifact hash.
7. Obtain a qualified legal review if distribution obligations or compatibility are unclear.

## Scope and limitations

This review covered the root MIT file, `package.json`, `package-lock.json` license metadata, and the font imports visible in the app layout. It did not inspect every upstream license file, every generated build artifact, or the contents of a native installer; no native installers currently exist in the audited repository. It should therefore be treated as an initial engineering inventory, not a declaration of complete legal compliance.
