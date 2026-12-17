// src/containers/global/Web3AuthProvider.tsx
//
// The Web3Auth session lifecycle lives in @filedgr/web-core/auth, exactly as it
// does in filedgr-web-app. This file keeps only the env/brand/chain/login-method
// configuration and hands it to the shared provider via `buildOptions`.
// Consumers still import `useWeb3Auth` and `<Web3AuthProvider>` from here.
//
// What this replaces: a local copy of the whole provider — init, the
// rehydration race on refresh, the CONNECTED/ERRORED listener bookkeeping,
// idToken fallbacks and user normalisation. All of that is web-core's now, and
// fixes to it arrive with a version bump rather than a patch applied by hand in
// every demo.
import { IS_PRODUCTION } from "@/shared/constants/stage";
import {
  FILEDGR_MODAL_CONFIG,
  Web3AuthProvider as CoreWeb3AuthProvider,
  ResolvedTheme,
  useWeb3Auth,
} from "@filedgr/web-core/auth";
import {
  CHAIN_NAMESPACES,
  WEB3AUTH_NETWORK,
  Web3AuthOptions,
} from "@web3auth/modal";
import React from "react";

export { useWeb3Auth };
export type { Web3AuthContextType } from "@filedgr/web-core/auth";

const THEME_STORAGE_KEY = "home-record-theme";

const clientId = import.meta.env.VITE_AUTH_CLIENT_ID;

// Web3Auth v11 sends this logo to its server when an email code is requested,
// and the server rejects anything that is not a public https URL. A local dev
// server (http://localhost) therefore uses the copy on the Filedgr web app.
const LOGO_URL = `${
  window.location.protocol === "https:"
    ? window.location.origin
    : "https://app.filedgr.network"
}/filedgr-owl.png`;

const buildOptions = (resolvedTheme: ResolvedTheme): Web3AuthOptions => {
  const chainConfig = {
    chainNamespace: CHAIN_NAMESPACES.EIP155,
    chainId: IS_PRODUCTION
      ? "0x89" // hex of 137, mainnet
      : "0x13882", // hex of 80002, polygon amoy testnet
    rpcTarget: IS_PRODUCTION
      ? import.meta.env.VITE_POLYGON_MAINNET_RPC ||
        "https://patient-attentive-moon.matic.quiknode.pro/e421f30bfdbed3036e4168567a9b21afabd9d77b/"
      : import.meta.env.VITE_POLYGON_AMOY_RPC ||
        "https://withered-hidden-meme.matic-amoy.quiknode.pro/2573d0529c060b351ab3e634c4a1d5c1b1640081/",
    displayName: IS_PRODUCTION ? "Polygon" : "Polygon Amoy Testnet",
    blockExplorerUrl: IS_PRODUCTION
      ? "https://polygonscan.com/"
      : "https://amoy.polygonscan.com/",
    ticker: "POL",
    tickerName: "Polygon Ecosystem Token",
    logo: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  };

  return {
    clientId,
    web3AuthNetwork: IS_PRODUCTION
      ? WEB3AUTH_NETWORK.SAPPHIRE_MAINNET
      : WEB3AUTH_NETWORK.SAPPHIRE_DEVNET,
    chains: [chainConfig],
    defaultChainId: chainConfig.chainId,
    uiConfig: {
      appName: "Home Record",
      // Without these the modal shows the old owl set in the Web3Auth dashboard.
      logoLight: LOGO_URL,
      logoDark: LOGO_URL,
      mode: resolvedTheme,
      theme: {
        primary: "#1B9A85",
        onPrimary: "#FFFFFF",
      },
      defaultLanguage: "en",
      // uxMode is set by the provider's loginMode="redirect" below.
    },
    // Google + Email, shared with the other Filedgr apps.
    modalConfig: FILEDGR_MODAL_CONFIG,
  };
};

// HashRouter: the route is the hash, not the pathname.
const getReturnPath = () => window.location.hash.slice(1) || "/";

export const Web3AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => (
  <CoreWeb3AuthProvider
    buildOptions={buildOptions}
    // Sign-in navigates this tab instead of opening a popup, as in
    // filedgr-web-app. `login()` therefore never resolves for Google/email:
    // web-core stashes the current route before leaving and
    // <PostLoginRedirect> returns to it.
    loginMode="redirect"
    getReturnPath={getReturnPath}
    themeStorageKey={THEME_STORAGE_KEY}
    preserveOnLogout={[THEME_STORAGE_KEY]}
  >
    {children}
  </CoreWeb3AuthProvider>
);
