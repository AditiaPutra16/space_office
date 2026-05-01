const FEATURES_MAP = [
  {
    label: "Privacy",
    description: "For Yourself",
    icon: "/assets/images/icons/security-user.svg",
  },
  {
    label: "High-speed Wi-Fi",
    description: "For Yourself",
    icon: "/assets/images/icons/wifi.svg",
  },
  {
    label: "Free Coffee",
    description: "For Yourself",
    icon: "/assets/images/icons/coffee.svg",
  },
];

export default function OfficeFeatures({ features }: { features: string[] }) {
  if (!features || !Array.isArray(features)) {
    return null;
  }
  
  return (
    <div className="grid grid-cols-3 gap-x-5 gap-y-[30px]">
      {features.map((feature, index) => {
        const mathed = FEATURES_MAP.find((f) => f.label === feature);

        if (!mathed) return null;
        return (
          <div key={feature } className="flex items-center gap-4">
            <img src={mathed.icon} 
            width={34} 
            height={34} 
            alt="icon" />
            <div className="flex flex-col gap-[2px]">
              <p className="font-bold text-lg leading-[24px]">{mathed.label}</p>
              <p className="text-sm leading-[21px]">{mathed.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
