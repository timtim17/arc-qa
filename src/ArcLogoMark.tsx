export function ArcLogoMark({ class: className }: { class?: string }) {
  return (
    <svg
      class={className}
      viewBox="0 0 1042 1042"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <filter id="arc-logo-glow-blue" x="-100%" y="-100%" width="300%" height="300%">
          <feDropShadow dx="0" dy="0" stdDeviation="24" flood-color="#008fff" flood-opacity="1" />
          <feDropShadow dx="0" dy="0" stdDeviation="64" flood-color="#008fff" flood-opacity="0.9" />
          <feDropShadow dx="0" dy="0" stdDeviation="130" flood-color="#008fff" flood-opacity="0.65" />
        </filter>
        <filter id="arc-logo-glow-red" x="-100%" y="-100%" width="300%" height="300%">
          <feDropShadow dx="0" dy="0" stdDeviation="24" flood-color="#ff3030" flood-opacity="1" />
          <feDropShadow dx="0" dy="0" stdDeviation="64" flood-color="#ff3030" flood-opacity="0.9" />
          <feDropShadow dx="0" dy="0" stdDeviation="130" flood-color="#ff3030" flood-opacity="0.65" />
        </filter>
      </defs>
      <path
        class="logo-path logo-path-blue"
        d="M331.7,497.655c6.86,-0 13.721,-2.411 18.913,-6.676l397.554,-322.826c7.974,-6.49 18.914,2.967 13.722,11.682l-173.373,300.203c-4.451,7.788 1.112,17.43 10.198,17.43l282.403,-0c5.006,-0 9.271,-4.079 9.271,-9.271l0,-110.514c0,-5.007 -4.079,-9.271 -9.271,-9.271l-63.231,-0c-7.046,-0 -11.496,-7.603 -7.973,-13.722l192.658,-333.209c3.523,-6.119 -0.928,-13.722 -7.974,-13.722l-241.053,0c-7.788,0 -15.576,2.782 -21.695,7.603l-577.786,469.127c-5.378,4.45 -2.225,13.165 4.635,13.165l173.003,0l-0.002,0l0.001,0.001Z"
      />
      <path
        class="logo-path logo-path-red"
        d="M709.781,544.196c-6.86,0 -13.721,2.411 -18.913,6.676l-397.554,322.826c-7.973,6.49 -18.914,-2.967 -13.722,-11.682l173.373,-300.203c4.45,-7.788 -1.112,-17.43 -10.198,-17.43l-282.403,0c-5.006,0 -9.271,4.079 -9.271,9.271l0,110.514c0,5.007 4.08,9.272 9.271,9.272l63.231,-0c7.046,-0 11.496,7.602 7.973,13.721l-192.472,333.025c-3.523,6.119 0.927,13.721 7.973,13.721l241.054,0c4.264,0 8.528,-0.833 12.518,-2.379c3.298,-1.278 6.408,-3.042 9.177,-5.223l577.786,-468.943c5.378,-4.45 2.226,-13.165 -4.635,-13.165l-173.188,-0l0,-0l0,-0.001Z"
      />
    </svg>
  );
}
