import { useState } from 'react';
import { Icon } from '@/components/common/Icon';
import type { TimelineNode } from '@/types/content';

export function TimelineNodeIcon({ node }: { node: TimelineNode }) {
  const [failed, setFailed] = useState(false);

  if (node.image && !failed) {
    return (
      <img
        src={node.image}
        alt=""
        className="node-photo"
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
      />
    );
  }

  return <Icon name={node.icon} size={26} />;
}
