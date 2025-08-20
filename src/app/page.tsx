import Image from "next/image";
import InstallPrompt from "./InstallPrompt";
import PushNotificationManager from "./PushNotificationManager";

// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// import ServiceWorkerUpdater from "./ServiceWorkerUpdater";
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1>Hello World ----</h1>
        <InstallPrompt />
        {
        /* // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
        // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ******************************** */
        }
        {/* <ServiceWorkerUpdater /> */}
        {
        /* // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
        // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ******************************** */
        }
        <PushNotificationManager />
      </main>
    </div>
  );
}
