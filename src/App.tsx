import { useEffect } from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import {
  VaultDetailPage,
  VaultShellPage,
} from "./containers/vaultDetail/loadable";
import { StreamDetailPage } from "./containers/streamDetail/loadable";
import { VaultsPage } from "./containers/vaults/loadable";
import { DashboardPage } from "./containers/dashboard/loadable";
import { ServiceRecordPage } from "./containers/serviceRecord/loadable";
import CreateProjectVaultModal from "./containers/projectVaults/components/CreateProjectVaultModal";
import AddSectionModal from "./containers/vaultDetail/components/AddSectionModal";
import UploadRecordModal from "./containers/upload/components/UploadRecordModal";
import UploadTray from "./containers/upload/components/UploadTray";
import AuthModal from "./shared/components/AuthModal";
import PageLayout from "./shared/components/PageLayOut";
import { PostLoginRedirect } from "./shared/components/PostLoginRedirect";
import ScrollToTop from "./shared/components/ScrollToTop";
import { appRoutes } from "./shared/constants/routes";

function App() {
  useEffect(() => {
    document.documentElement.classList.add("bg-surface-sunken");
  }, []);
  return (
    <HashRouter>
      <PostLoginRedirect />

      <AuthModal />

      {/* One upload modal for the whole app: the vault page and the stream
          page both open it, and both learn it finished the same way. */}
      <UploadRecordModal />

      {/* Likewise one form for starting a project, opened from a home's page. */}
      <CreateProjectVaultModal />

      {/* And one for adding a section, opened from the sections grid. */}
      <AddSectionModal />

      {/* Where an upload goes once the form hands it over, so filing a record
          never pins the homeowner to one page. */}
      <UploadTray />

      <ScrollToTop />

      <Routes>
        {/* Routes with Header and Footer */}
        <Route
          path={appRoutes.dashboard.path}
          element={
            /* The landing page opens on the film at full height, so the header
               island floats on it rather than sitting in a band above it. */
            <PageLayout bleed>
              <DashboardPage />
            </PageLayout>
          }
          index
        />
        <Route
          path={appRoutes.vaults.path}
          element={
            <PageLayout>
              <VaultsPage />
            </PageLayout>
          }
        />
        {/* One layout route for the whole vault. The house, the way out and
            the provenance are mounted once here, so opening a section swaps
            only the records beneath them — the photograph is never unmounted
            and never reloads. */}
        <Route
          path={appRoutes.vaultDetail.path}
          element={
            <PageLayout bleed>
              <VaultShellPage />
            </PageLayout>
          }
        >
          <Route index element={<VaultDetailPage />} />
          <Route
            path={appRoutes.streamDetail.path}
            element={<StreamDetailPage />}
          />
        </Route>

        <Route
          path={appRoutes.serviceRecord.path}
          element={
            <PageLayout>
              <ServiceRecordPage />
            </PageLayout>
          }
        />

        {/* Route without Header and Footer (do not wrap in PageLayout) */}
      </Routes>
    </HashRouter>
  );
}

export default App;
