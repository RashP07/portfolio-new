import React from "react";

const SectionLabel = ({ children, icon: Icon, as: Tag = "h2" }) => {
  return (
    <div className="flex items-center gap-2.5 mb-6">
      {Icon && (
        <Icon size={16} weight="duotone" className="text-accent" />
      )}
      <Tag className="text-lg font-display font-semibold text-accent-text">
        {children}
      </Tag>
    </div>
  );
};

export default SectionLabel;
