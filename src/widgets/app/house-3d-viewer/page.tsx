'use client';

import HouseViewer from './HouseViewer';

export default function Page() {
  return (
    <HouseViewer
      rooms={[]}
      wallColorHex="#e8e4dc"
      floorMaterials={{}}
      costEstimate={null}
    />
  );
}
