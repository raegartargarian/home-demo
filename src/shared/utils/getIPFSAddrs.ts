const env = import.meta.env.VITE_ENV || "development";
// Dev reads public files from a path-style gateway; test and prod keep the per-CID subdomain.
const getIPFsPubUrl = (cid: string) => {
  return env === "development"
    ? `https://ipfs.filedgr.network/ipfs/${cid}`
    : env === "testnet"
      ? `https://${cid}.ipfs.pub.test.filedgr.network/#/home`
      : `https://${cid}.ipfs.pub.filedgr.network/#/home`;
};
const getIPFsPrivAddr = () => {
  return env === "development"
    ? ".ipfs.priv.dev.filedgr.network/"
    : env === "testnet"
      ? ".ipfs.priv.test.filedgr.network/"
      : ".ipfs.priv.filedgr.network/";
};

export const getIPFSIMGAddr = (cid: string) => {
  return getIPFsPubUrl(cid);
};
export const getIPFSIMGAddrPrivate = (cid: string) => {
  return `https://${cid}${getIPFsPrivAddr()}`;
};
