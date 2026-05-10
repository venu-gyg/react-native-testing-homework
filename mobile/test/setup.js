// Jest setup file

// Force eager resolution of Expo's lazy global getters to avoid
// "import outside of test code" error with Jest 30 + Expo SDK 55.
// The lazy require() inside these getters would otherwise fire during
// test execution, which Jest 30 blocks.
if (typeof globalThis !== 'undefined') {
  // Access each lazy global to force resolution during setup phase
  try { void globalThis.__ExpoImportMetaRegistry; } catch (e) {}
  try { void globalThis.TextDecoder; } catch (e) {}
  try { void globalThis.TextDecoderStream; } catch (e) {}
  try { void globalThis.TextEncoderStream; } catch (e) {}
  try { void globalThis.URL; } catch (e) {}
  try { void globalThis.URLSearchParams; } catch (e) {}
  try { void globalThis.structuredClone; } catch (e) {}
}
