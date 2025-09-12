import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase"; // Your Firebase initialization file
import StoreDetails from "../components/StoreDetails";
import Navbar from "@/app/components/Navbar";

export default async function StoreDetailPage({ params }) {
  const storeId = params.id;
  const storeRef = doc(db, "stores", storeId);
  const docSnap = await getDoc(storeRef);

  if (!docSnap.exists()) {
    return <div>Store not found.</div>;
  }

  const storeData = docSnap.data();

  return (
    <>
      <Navbar />
      <StoreDetails storeId={storeId} storeDetails={storeData} />
    </>
  );
}
