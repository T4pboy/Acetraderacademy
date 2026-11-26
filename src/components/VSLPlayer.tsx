import WistiaVideo from "./WistiaVideo";

const MEDIA_ID = "nv1g39ag3e";

/** The main page's VSL, hosted on Wistia. */
export default function VSLPlayer() {
  return <WistiaVideo mediaId={MEDIA_ID} />;
}
