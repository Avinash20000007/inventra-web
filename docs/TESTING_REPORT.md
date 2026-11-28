# Testing Report

Native C tests validate initialization, insertion, hash lookup, update/deletion and missing keys. Frontend production build is validated with Vite and TypeScript. Backend deployment and migration operations must be run through Wrangler local mode. Add AddressSanitizer by compiling test targets with `-fsanitize=address,undefined` where supported.
