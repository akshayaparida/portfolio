export type PyqDiagramId =
  | "ai-courier-10"
  | "ai-dfs-cycle"
  | "ai-weighted-sg"
  | "ai-12node"
  | "algo-kruskal"
  | "algo-floyd"
  | "algo-multistage"
  | "algo-vertex-cover";

export default function PyqDiagrams({ id }: { id: PyqDiagramId }) {
  switch (id) {
    case "ai-courier-10":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="225"
            height="136"
            viewBox="0 0 215 130"
            className="pyq-svg"
            aria-label="10-City Courier Graph A to J"
          >
            <g stroke="#334155" strokeWidth="1.4">
              <line x1="108" y1="16" x2="36" y2="44" />
              <line x1="108" y1="16" x2="108" y2="44" />
              <line x1="108" y1="16" x2="180" y2="44" />
              <line x1="36" y1="44" x2="36" y2="88" />
              <line x1="36" y1="44" x2="72" y2="62" />
              <line x1="72" y1="62" x2="108" y2="76" />
              <line x1="108" y1="44" x2="108" y2="76" />
              <line x1="180" y1="44" x2="180" y2="88" />
              <line x1="108" y1="76" x2="108" y2="98" />
              <line x1="36" y1="88" x2="108" y2="116" />
              <line x1="180" y1="88" x2="108" y2="116" />
              <line x1="108" y1="98" x2="108" y2="116" />
            </g>
            <g fill="#f1f5f9" stroke="#0f2440" strokeWidth="1.4">
              <circle cx="108" cy="16" r="9.5" />
              <circle cx="36" cy="44" r="9.5" />
              <circle cx="108" cy="44" r="9.5" />
              <circle cx="180" cy="44" r="9.5" />
              <circle cx="72" cy="62" r="9.5" />
              <circle cx="108" cy="76" r="9.5" />
              <circle cx="36" cy="88" r="9.5" />
              <circle cx="180" cy="88" r="9.5" />
              <circle cx="108" cy="98" r="8.5" />
              <circle cx="108" cy="117" r="8.5" />
            </g>
            <g
              fontSize="8"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="108" y="16">
                A
              </text>
              <text x="36" y="44">
                B
              </text>
              <text x="108" y="44">
                C
              </text>
              <text x="180" y="44">
                D
              </text>
              <text x="72" y="62">
                F
              </text>
              <text x="108" y="76">
                G
              </text>
              <text x="36" y="88">
                E
              </text>
              <text x="180" y="88">
                H
              </text>
              <text x="108" y="98">
                J
              </text>
              <text x="108" y="117">
                I
              </text>
            </g>
          </svg>
          <table className="pyq-mini-table">
            <thead>
              <tr>
                <th>City</th>
                <th>Neighbours</th>
                <th>City</th>
                <th>Neighbours</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>A</td>
                <td>B, C, D</td>
                <td>F</td>
                <td>B, G</td>
              </tr>
              <tr>
                <td>B</td>
                <td>A, E, F</td>
                <td>G</td>
                <td>C, F, J</td>
              </tr>
              <tr>
                <td>C</td>
                <td>A, G</td>
                <td>H</td>
                <td>D, I</td>
              </tr>
              <tr>
                <td>D</td>
                <td>A, H</td>
                <td>I</td>
                <td>E, H, J</td>
              </tr>
              <tr>
                <td>E</td>
                <td>B, I</td>
                <td>J</td>
                <td>G, I</td>
              </tr>
            </tbody>
          </table>
        </div>
      );

    case "ai-dfs-cycle":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="270"
            height="136"
            viewBox="0 0 245 122"
            className="pyq-svg"
            aria-label="Directed DFS Graph with Cycles"
          >
            <defs>
              <marker
                id="dfsArr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M0 1L10 5L0 9z" fill="#0f2440" />
              </marker>
            </defs>
            <g
              stroke="#1e293b"
              strokeWidth="1.2"
              fill="none"
              markerEnd="url(#dfsArr)"
            >
              <line x1="112" y1="20" x2="78" y2="34" />
              <line x1="120" y1="24" x2="124" y2="32" />
              <line x1="128" y1="20" x2="170" y2="36" />
              <line x1="62" y1="46" x2="48" y2="58" />
              <line x1="124" y1="50" x2="124" y2="62" />
              <line x1="180" y1="52" x2="202" y2="64" />
              <line x1="36" y1="74" x2="24" y2="94" />
              <line x1="118" y1="78" x2="102" y2="96" />
              <line x1="130" y1="78" x2="146" y2="96" />
              <line x1="176" y1="52" x2="154" y2="94" />
              <line x1="76" y1="94" x2="52" y2="74" />
              <line x1="30" y1="104" x2="68" y2="104" />
              <path d="M 210 80 Q 238 96 226 52 Q 214 14 132 14" />
            </g>
            <g fill="#f1f5f9" stroke="#0f2440" strokeWidth="1.2">
              <circle cx="120" cy="14" r="9" />
              <circle cx="70" cy="40" r="9" />
              <circle cx="124" cy="40" r="9" />
              <circle cx="180" cy="42" r="9" />
              <circle cx="42" cy="66" r="9" />
              <circle cx="124" cy="70" r="9" />
              <circle cx="206" cy="72" r="9" />
              <circle cx="20" cy="104" r="9" />
              <circle cx="78" cy="104" r="9" />
              <circle cx="104" cy="104" r="9" />
              <circle cx="150" cy="104" r="9" />
            </g>
            <g
              fontSize="7.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="120" y="14">
                S
              </text>
              <text x="70" y="40">
                A
              </text>
              <text x="124" y="40">
                B
              </text>
              <text x="180" y="42">
                C
              </text>
              <text x="42" y="66">
                D
              </text>
              <text x="124" y="70">
                E
              </text>
              <text x="206" y="72">
                F
              </text>
              <text x="20" y="104">
                G
              </text>
              <text x="78" y="104">
                H
              </text>
              <text x="104" y="104">
                I
              </text>
              <text x="150" y="104">
                J
              </text>
            </g>
            <g fontSize="6.6" fill="#1d4ed8" fontWeight="700">
              <text x="102" y="12">
                9
              </text>
              <text x="53" y="41">
                5
              </text>
              <text x="108" y="41">
                7
              </text>
              <text x="164" y="43">
                6
              </text>
              <text x="27" y="66">
                4
              </text>
              <text x="109" y="71">
                5
              </text>
              <text x="190" y="74">
                5
              </text>
              <text x="6" y="105">
                3
              </text>
              <text x="63" y="105">
                6
              </text>
              <text x="90" y="105">
                3
              </text>
              <text x="163" y="105">
                0
              </text>
            </g>
          </svg>
        </div>
      );

    case "ai-weighted-sg":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="255"
            height="130"
            viewBox="0 0 240 122"
            className="pyq-svg"
            aria-label="Weighted A-star Graph S to G"
          >
            <defs>
              <marker
                id="sgArr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto"
              >
                <path d="M0 1L10 5L0 9z" fill="#0f2440" />
              </marker>
            </defs>
            <g
              stroke="#1e293b"
              strokeWidth="1.3"
              fill="none"
              markerEnd="url(#sgArr)"
            >
              <line x1="36" y1="54" x2="86" y2="26" />
              <line x1="36" y1="62" x2="72" y2="96" />
              <line x1="108" y1="24" x2="146" y2="42" />
              <line x1="110" y1="20" x2="194" y2="28" />
              <line x1="88" y1="92" x2="146" y2="54" />
              <line x1="88" y1="102" x2="132" y2="108" />
              <line x1="168" y1="45" x2="194" y2="33" />
              <line x1="158" y1="56" x2="148" y2="96" />
              <line x1="206" y1="40" x2="206" y2="74" />
              <line x1="156" y1="104" x2="195" y2="91" />
            </g>
            <g
              fontSize="7.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              <text x="58" y="34">
                3
              </text>
              <text x="48" y="85">
                2
              </text>
              <text x="128" y="29">
                5
              </text>
              <text x="155" y="18">
                10
              </text>
              <text x="114" y="68">
                1
              </text>
              <text x="108" y="114">
                4
              </text>
              <text x="180" y="34">
                2
              </text>
              <text x="165" y="76">
                1
              </text>
              <text x="215" y="60">
                4
              </text>
              <text x="178" y="106">
                3
              </text>
            </g>
            <g fill="#f1f5f9" stroke="#0f2440" strokeWidth="1.3">
              <circle cx="26" cy="58" r="12" />
              <circle cx="98" cy="20" r="11" />
              <circle cx="80" cy="100" r="11" />
              <circle cx="158" cy="46" r="11" />
              <circle cx="206" cy="30" r="11" />
              <circle cx="144" cy="106" r="11" />
              <circle cx="206" cy="86" r="12" />
            </g>
            <g
              fontSize="7.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              <text x="26" y="57">
                S
              </text>
              <text x="26" y="66" fontSize="6">
                h=7
              </text>
              <text x="98" y="19">
                A
              </text>
              <text x="98" y="27" fontSize="5.8">
                h=9
              </text>
              <text x="80" y="99">
                D
              </text>
              <text x="80" y="107" fontSize="5.8">
                h=5
              </text>
              <text x="158" y="45">
                B
              </text>
              <text x="158" y="53" fontSize="5.8">
                h=4
              </text>
              <text x="206" y="29">
                C
              </text>
              <text x="206" y="37" fontSize="5.8">
                h=2
              </text>
              <text x="144" y="105">
                E
              </text>
              <text x="144" y="113" fontSize="5.8">
                h=3
              </text>
              <text x="206" y="85">
                G
              </text>
              <text x="206" y="94" fontSize="6">
                h=0
              </text>
            </g>
          </svg>
        </div>
      );

    case "ai-12node":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="300"
            height="165"
            viewBox="0 0 280 152"
            className="pyq-svg"
            aria-label="12-Node Weighted Search Graph"
          >
            <defs>
              <marker
                id="n12Arr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="4.5"
                markerHeight="4.5"
                orient="auto"
              >
                <path d="M0 1L10 5L0 9z" fill="#0f2440" />
              </marker>
            </defs>
            <g
              stroke="#1e293b"
              strokeWidth="1.1"
              fill="none"
              markerEnd="url(#n12Arr)"
            >
              <line x1="60" y1="20" x2="108" y2="24" />
              <line x1="56" y1="28" x2="80" y2="42" />
              <line x1="46" y1="30" x2="36" y2="54" />
              <line x1="44" y1="62" x2="78" y2="52" />
              <line x1="44" y1="70" x2="74" y2="88" />
              <line x1="132" y1="26" x2="206" y2="34" />
              <line x1="130" y1="32" x2="162" y2="52" />
              <line x1="114" y1="36" x2="90" y2="84" />
              <line x1="94" y1="88" x2="158" y2="62" />
              <line x1="92" y1="98" x2="138" y2="112" />
              <line x1="76" y1="100" x2="36" y2="124" />
              <line x1="218" y1="46" x2="212" y2="74" />
              <line x1="180" y1="64" x2="200" y2="78" />
              <line x1="38" y1="130" x2="136" y2="116" />
              <line x1="38" y1="136" x2="90" y2="138" />
              <line x1="160" y1="108" x2="198" y2="90" />
              <line x1="142" y1="120" x2="112" y2="134" />
              <line x1="158" y1="120" x2="196" y2="134" />
              <line x1="114" y1="139" x2="194" y2="141" />
              <line x1="208" y1="130" x2="210" y2="98" />
            </g>
            <g
              fontSize="6.8"
              fontWeight="700"
              fill="#1d4ed8"
              textAnchor="middle"
            >
              <text x="84" y="19">
                11
              </text>
              <text x="72" y="34">
                18
              </text>
              <text x="34" y="44">
                4
              </text>
              <text x="59" y="54">
                8
              </text>
              <text x="54" y="83">
                5
              </text>
              <text x="170" y="26">
                20
              </text>
              <text x="150" y="40">
                2
              </text>
              <text x="97" y="61">
                13
              </text>
              <text x="128" y="70">
                1
              </text>
              <text x="118" y="102">
                20
              </text>
              <text x="52" y="110">
                1
              </text>
              <text x="223" y="62">
                19
              </text>
              <text x="196" y="67">
                13
              </text>
              <text x="88" y="120">
                1
              </text>
              <text x="64" y="135">
                2
              </text>
              <text x="178" y="96">
                3
              </text>
              <text x="123" y="126">
                5
              </text>
              <text x="180" y="124">
                13
              </text>
              <text x="154" y="137">
                7
              </text>
            </g>
            <g fill="#f1f5f9" stroke="#0f2440" strokeWidth="1.2">
              <circle cx="50" cy="20" r="10" />
              <circle cx="120" cy="26" r="10" />
              <circle cx="218" cy="36" r="10" />
              <circle cx="88" cy="48" r="9" />
              <circle cx="34" cy="64" r="10" />
              <circle cx="170" cy="58" r="10" />
              <circle cx="84" cy="92" r="10" />
              <circle cx="210" cy="86" r="11" />
              <circle cx="26" cy="132" r="10" />
              <circle cx="148" cy="113" r="10" />
              <circle cx="102" cy="139" r="10" />
              <circle cx="206" cy="140" r="10" />
            </g>
            <g fontSize="7" fontWeight="700" fill="#0f172a" textAnchor="middle">
              <text x="50" y="19">
                S
              </text>
              <text x="50" y="27" fontSize="5.5">
                (1)
              </text>
              <text x="120" y="25">
                C
              </text>
              <text x="120" y="33" fontSize="5.5">
                (2)
              </text>
              <text x="218" y="35">
                E
              </text>
              <text x="218" y="43" fontSize="5.5">
                (3)
              </text>
              <text x="88" y="47">
                B
              </text>
              <text x="88" y="54" fontSize="5.2">
                (5)
              </text>
              <text x="34" y="63">
                A
              </text>
              <text x="34" y="71" fontSize="5.5">
                (8)
              </text>
              <text x="170" y="57">
                F
              </text>
              <text x="170" y="65" fontSize="5.5">
                (2)
              </text>
              <text x="84" y="91">
                D
              </text>
              <text x="84" y="99" fontSize="5.5">
                (7)
              </text>
              <text x="210" y="85">
                G
              </text>
              <text x="210" y="93" fontSize="5.5">
                (0)
              </text>
              <text x="26" y="131">
                H
              </text>
              <text x="26" y="139" fontSize="5.5">
                (9)
              </text>
              <text x="148" y="112">
                I
              </text>
              <text x="148" y="120" fontSize="5.5">
                (11)
              </text>
              <text x="102" y="138">
                J
              </text>
              <text x="102" y="146" fontSize="5.2">
                (13)
              </text>
              <text x="206" y="139">
                K
              </text>
              <text x="206" y="147" fontSize="5.5">
                (4)
              </text>
            </g>
          </svg>
        </div>
      );

    case "algo-kruskal":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="370"
            height="145"
            viewBox="0 0 390 150"
            className="pyq-svg"
            aria-label="Kruskal Minimum Spanning Tree Graph"
          >
            <g stroke="#1e293b" strokeWidth="1.8">
              <line x1="50" y1="30" x2="190" y2="30" />
              <line x1="190" y1="30" x2="335" y2="30" />
              <line x1="50" y1="30" x2="50" y2="85" />
              <line x1="50" y1="85" x2="190" y2="30" />
              <line x1="190" y1="30" x2="190" y2="85" />
              <line x1="190" y1="85" x2="335" y2="30" />
              <line x1="335" y1="30" x2="335" y2="85" />
              <line x1="50" y1="85" x2="190" y2="85" />
              <line x1="190" y1="85" x2="335" y2="85" />
              <line x1="50" y1="85" x2="190" y2="132" />
              <line x1="190" y1="85" x2="190" y2="132" />
              <line x1="335" y1="85" x2="190" y2="132" />
            </g>
            <g
              fontSize="11"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              <rect x="112" y="12" width="16" height="14" fill="#fff" />
              <text x="120" y="23">
                1
              </text>
              <rect x="255" y="12" width="16" height="14" fill="#fff" />
              <text x="263" y="23">
                2
              </text>
              <rect x="33" y="50" width="14" height="14" fill="#fff" />
              <text x="40" y="61">
                4
              </text>
              <rect x="108" y="45" width="14" height="14" fill="#fff" />
              <text x="115" y="56">
                6
              </text>
              <rect x="172" y="50" width="14" height="14" fill="#fff" />
              <text x="179" y="61">
                4
              </text>
              <rect x="256" y="45" width="14" height="14" fill="#fff" />
              <text x="263" y="56">
                5
              </text>
              <rect x="342" y="50" width="14" height="14" fill="#fff" />
              <text x="349" y="61">
                6
              </text>
              <rect x="114" y="69" width="14" height="14" fill="#fff" />
              <text x="121" y="80">
                3
              </text>
              <rect x="256" y="69" width="14" height="14" fill="#fff" />
              <text x="263" y="80">
                8
              </text>
              <rect x="104" y="103" width="14" height="14" fill="#fff" />
              <text x="111" y="114">
                4
              </text>
              <rect x="173" y="102" width="14" height="14" fill="#fff" />
              <text x="180" y="113">
                7
              </text>
              <rect x="262" y="103" width="14" height="14" fill="#fff" />
              <text x="269" y="114">
                3
              </text>
            </g>
            <g fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.8">
              <circle cx="50" cy="30" r="13" />
              <circle cx="190" cy="30" r="13" />
              <circle cx="335" cy="30" r="13" />
              <circle cx="50" cy="85" r="13" />
              <circle cx="190" cy="85" r="13" />
              <circle cx="335" cy="85" r="13" />
              <circle cx="190" cy="132" r="13" />
            </g>
            <g
              fontSize="11.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="50" y="30">
                1
              </text>
              <text x="190" y="30">
                2
              </text>
              <text x="335" y="30">
                3
              </text>
              <text x="50" y="85">
                4
              </text>
              <text x="190" y="85">
                5
              </text>
              <text x="335" y="85">
                6
              </text>
              <text x="190" y="132">
                7
              </text>
            </g>
          </svg>
        </div>
      );

    case "algo-floyd":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="255"
            height="142"
            viewBox="0 0 260 142"
            className="pyq-svg"
            aria-label="Floyd-Warshall Directed Graph"
          >
            <defs>
              <marker
                id="flArr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
              </marker>
            </defs>
            <g
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.6"
              markerEnd="url(#flArr)"
            >
              <path d="M 55 34 Q 40 71 55 108" />
              <path d="M 69 108 Q 84 71 69 34" />
              <line x1="77" y1="120" x2="183" y2="120" />
              <line x1="183" y1="22" x2="77" y2="22" />
              <line x1="73" y1="110" x2="187" y2="32" />
              <line x1="187" y1="110" x2="73" y2="32" />
              <path d="M 191 34 Q 176 71 191 108" />
              <path d="M 205 108 Q 220 71 205 34" />
            </g>
            <g
              fontSize="10.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              <text x="130" y="15">
                15
              </text>
              <text x="36" y="74">
                5
              </text>
              <text x="86" y="74">
                50
              </text>
              <text x="130" y="135">
                15
              </text>
              <text x="108" y="47">
                30
              </text>
              <text x="108" y="99">
                5
              </text>
              <text x="174" y="74">
                5
              </text>
              <text x="224" y="74">
                15
              </text>
            </g>
            <g fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.8">
              <circle cx="62" cy="22" r="14" />
              <circle cx="62" cy="120" r="14" />
              <circle cx="198" cy="120" r="14" />
              <circle cx="198" cy="22" r="14" />
            </g>
            <g
              fontSize="11.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="62" y="22">
                1
              </text>
              <text x="62" y="120">
                2
              </text>
              <text x="198" y="120">
                3
              </text>
              <text x="198" y="22">
                4
              </text>
            </g>
          </svg>
        </div>
      );

    case "algo-multistage":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="400"
            height="142"
            viewBox="0 0 420 145"
            className="pyq-svg"
            aria-label="Multistage Graph s to t"
          >
            <defs>
              <marker
                id="msArr"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a" />
              </marker>
            </defs>
            <g
              fill="none"
              stroke="#1e293b"
              strokeWidth="1.5"
              markerEnd="url(#msArr)"
            >
              <line x1="56" y1="68" x2="122" y2="28" />
              <line x1="58" y1="74" x2="119" y2="74" />
              <line x1="56" y1="80" x2="122" y2="118" />
              <line x1="146" y1="26" x2="213" y2="49" />
              <line x1="146" y1="70" x2="212" y2="54" />
              <line x1="146" y1="78" x2="212" y2="96" />
              <line x1="145" y1="115" x2="215" y2="61" />
              <line x1="147" y1="121" x2="212" y2="103" />
              <line x1="239" y1="51" x2="299" y2="51" />
              <line x1="238" y1="58" x2="301" y2="93" />
              <line x1="238" y1="93" x2="301" y2="58" />
              <line x1="239" y1="100" x2="299" y2="100" />
              <line x1="326" y1="55" x2="371" y2="70" />
              <line x1="326" y1="95" x2="371" y2="80" />
            </g>
            <g
              fontSize="10"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
            >
              <rect x="76" y="31" width="12" height="12" fill="#fff" />
              <text x="82" y="41">
                9
              </text>
              <rect x="82" y="57" width="12" height="12" fill="#fff" />
              <text x="88" y="67">
                7
              </text>
              <rect x="76" y="99" width="12" height="12" fill="#fff" />
              <text x="82" y="109">
                3
              </text>
              <rect x="174" y="21" width="12" height="12" fill="#fff" />
              <text x="180" y="31">
                4
              </text>
              <rect x="172" y="47" width="12" height="12" fill="#fff" />
              <text x="178" y="57">
                2
              </text>
              <rect x="167" y="71" width="12" height="12" fill="#fff" />
              <text x="173" y="81">
                5
              </text>
              <rect x="172" y="87" width="12" height="12" fill="#fff" />
              <text x="178" y="97">
                1
              </text>
              <rect x="171" y="112" width="18" height="12" fill="#fff" />
              <text x="180" y="122">
                11
              </text>
              <rect x="264" y="34" width="12" height="12" fill="#fff" />
              <text x="270" y="44">
                6
              </text>
              <rect x="276" y="54" width="12" height="12" fill="#fff" />
              <text x="282" y="64">
                5
              </text>
              <rect x="251" y="75" width="16" height="12" fill="#fff" />
              <text x="259" y="85">
                10
              </text>
              <rect x="264" y="103" width="12" height="12" fill="#fff" />
              <text x="270" y="113">
                6
              </text>
              <rect x="346" y="44" width="12" height="12" fill="#fff" />
              <text x="352" y="54">
                4
              </text>
              <rect x="346" y="88" width="12" height="12" fill="#fff" />
              <text x="352" y="98">
                2
              </text>
            </g>
            <g fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.6">
              <circle cx="45" cy="74" r="12" />
              <circle cx="133" cy="23" r="12" />
              <circle cx="133" cy="74" r="12" />
              <circle cx="133" cy="123" r="12" />
              <circle cx="226" cy="51" r="12" />
              <circle cx="226" cy="100" r="12" />
              <circle cx="313" cy="51" r="12" />
              <circle cx="313" cy="100" r="12" />
              <circle cx="383" cy="74" r="12" />
            </g>
            <g
              fontSize="10.5"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="45" y="74">
                1
              </text>
              <text x="23" y="74" fontStyle="italic">
                s
              </text>
              <text x="133" y="23">
                2
              </text>
              <text x="133" y="74">
                3
              </text>
              <text x="133" y="123">
                4
              </text>
              <text x="226" y="51">
                5
              </text>
              <text x="226" y="100">
                6
              </text>
              <text x="313" y="51">
                7
              </text>
              <text x="313" y="100">
                8
              </text>
              <text x="383" y="74">
                9
              </text>
              <text x="404" y="74" fontStyle="italic">
                t
              </text>
            </g>
          </svg>
        </div>
      );

    case "algo-vertex-cover":
      return (
        <div className="pyq-diagram-row">
          <svg
            width="255"
            height="120"
            viewBox="0 10 290 128"
            className="pyq-svg"
            aria-label="Vertex Cover 2-Approximation Graph"
          >
            <g stroke="#1e293b" strokeWidth="1.6">
              <line x1="50" y1="26" x2="120" y2="32" />
              <line x1="50" y1="26" x2="50" y2="80" />
              <line x1="120" y1="32" x2="120" y2="88" />
              <line x1="50" y1="80" x2="120" y2="88" />
              <line x1="50" y1="80" x2="195" y2="122" />
              <line x1="120" y1="88" x2="195" y2="122" />
              <line x1="120" y1="88" x2="205" y2="56" />
              <line x1="205" y1="56" x2="258" y2="90" />
              <line x1="195" y1="122" x2="258" y2="90" />
            </g>
            <g fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.7">
              <circle cx="50" cy="26" r="12" />
              <circle cx="120" cy="32" r="12" />
              <circle cx="50" cy="80" r="12" />
              <circle cx="120" cy="88" r="12" />
              <circle cx="205" cy="56" r="12" />
              <circle cx="195" cy="122" r="12" />
              <circle cx="258" cy="90" r="12" />
            </g>
            <g
              fontSize="11"
              fontWeight="700"
              fill="#0f172a"
              textAnchor="middle"
              dominantBaseline="central"
            >
              <text x="50" y="26">
                1
              </text>
              <text x="120" y="32">
                2
              </text>
              <text x="50" y="80">
                3
              </text>
              <text x="120" y="88">
                4
              </text>
              <text x="205" y="56">
                5
              </text>
              <text x="195" y="122">
                6
              </text>
              <text x="258" y="90">
                7
              </text>
            </g>
          </svg>
        </div>
      );
  }
}
