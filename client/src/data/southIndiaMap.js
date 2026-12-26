// Geographically accurate South India state & UT boundaries projected from GeoJSON
import alleppeyImg from '../assets/landmarks/alleppey.jpg'
import arakuImg from '../assets/landmarks/araku.jpg'
import aurovilleImg from '../assets/landmarks/auroville.jpg'
import brihadeeswararImg from '../assets/landmarks/brihadeeswarar.jpg'
import charminarImg from '../assets/landmarks/charminar.jpg'
import coorgImg from '../assets/landmarks/coorg.jpg'
import golcondaImg from '../assets/landmarks/golconda.jpg'
import hampiImg from '../assets/landmarks/hampi.jpg'
import kanyakumariImg from '../assets/landmarks/kanyakumari.jpg'
import manakulaImg from '../assets/landmarks/manakula.jpg'
import meenakshiImg from '../assets/landmarks/meenakshi.jpg'
import munnarImg from '../assets/landmarks/munnar.jpg'
import mysorePalaceImg from '../assets/landmarks/mysore_palace.jpg'
import ootyImg from '../assets/landmarks/ooty.jpg'
import padmanabhaswamyImg from '../assets/landmarks/padmanabhaswamy.jpg'
import thousandPillarImg from '../assets/landmarks/thousand_pillar.jpg'
import tirupatiImg from '../assets/landmarks/tirupati.jpg'
import undavalliImg from '../assets/landmarks/undavalli.jpg'
import whitetownImg from '../assets/landmarks/whitetown.jpg'

export const SOUTH_INDIA_VIEWBOX = '0 0 600 660'

export const SOUTH_INDIA_REGIONS = [
  {
    "id": "tamil-nadu",
    "name": "Tamil Nadu",
    "type": "State",
    "capital": {
      "name": "Chennai",
      "x": 341.9,
      "y": 376.5,
      "labelDx": 14,
      "labelDy": -6,
      "anchor": "start"
    },
    "color": "#C97B63",
    "labelPos": {
      "x": 234,
      "y": 506
    },
    "path": "M 328.9,418.8 L 321.4,429.2 L 320.6,434.0 L 317.8,433.8 L 312.9,437.9 L 319.0,439.7 L 316.6,451.0 L 321.4,473.8 L 321.1,483.5 L 316.0,483.0 L 314.8,486.4 L 319.5,488.9 L 321.0,491.6 L 321.5,519.4 L 317.0,520.0 L 298.1,517.6 L 292.2,522.1 L 290.2,526.8 L 291.4,531.3 L 278.0,549.7 L 274.0,560.9 L 282.2,569.6 L 286.8,570.3 L 295.6,569.0 L 294.0,572.4 L 289.1,570.7 L 278.1,570.9 L 272.6,571.7 L 258.1,578.2 L 250.4,578.9 L 240.7,586.2 L 237.9,590.8 L 237.4,594.8 L 239.1,597.6 L 236.3,601.2 L 236.5,610.3 L 232.3,616.6 L 221.6,623.1 L 219.2,627.6 L 209.1,628.8 L 207.4,632.0 L 202.0,631.1 L 191.4,626.7 L 184.8,621.0 L 192.9,610.0 L 193.3,606.4 L 188.3,598.0 L 192.6,591.0 L 189.5,588.6 L 187.3,584.4 L 193.2,577.1 L 193.9,569.6 L 199.9,558.1 L 195.7,554.1 L 193.3,555.7 L 188.2,553.6 L 192.1,544.1 L 190.5,540.1 L 193.0,532.4 L 194.2,522.0 L 188.9,515.6 L 179.0,522.6 L 174.6,520.6 L 171.7,516.5 L 170.8,512.2 L 171.9,503.4 L 175.3,493.9 L 171.5,489.4 L 162.9,485.9 L 167.7,478.8 L 164.8,474.3 L 165.4,470.6 L 161.5,472.9 L 152.3,472.5 L 156.2,469.0 L 157.5,464.5 L 142.0,455.9 L 149.1,452.1 L 151.1,448.5 L 155.7,446.9 L 158.1,451.1 L 172.4,452.5 L 171.8,449.4 L 175.4,442.2 L 180.5,441.2 L 185.4,443.3 L 194.4,441.5 L 201.1,443.6 L 204.4,434.6 L 213.4,434.2 L 218.3,426.0 L 216.9,423.8 L 210.2,421.2 L 204.9,421.7 L 203.3,419.3 L 210.4,413.0 L 211.4,406.9 L 209.0,405.5 L 209.7,397.7 L 216.5,397.5 L 221.1,387.6 L 225.9,386.3 L 228.4,389.1 L 232.3,388.3 L 236.1,391.8 L 240.9,393.0 L 244.4,397.8 L 249.8,399.8 L 258.8,391.8 L 260.2,381.2 L 273.6,375.8 L 278.7,376.3 L 287.0,379.7 L 290.6,375.4 L 290.3,372.7 L 293.0,374.4 L 300.6,371.1 L 299.1,363.6 L 305.6,363.4 L 305.4,366.7 L 312.8,365.6 L 313.7,369.4 L 318.3,368.5 L 319.0,364.6 L 325.8,362.2 L 330.3,353.3 L 332.4,355.8 L 339.1,355.7 L 341.8,351.9 L 344.6,358.0 L 345.5,366.7 L 343.4,373.5 L 341.1,392.0 L 335.3,410.8 L 328.9,418.8 Z",
    "destinations": [
      {
        "name": "Ooty",
        "x": 164.8,
        "y": 461.9,
        "labelDx": 12,
        "labelDy": -10,
        "anchor": "start"
      },
      {
        "name": "Kanyakumari",
        "x": 206.6,
        "y": 631.4,
        "labelDx": 14,
        "labelDy": -4,
        "anchor": "start"
      }
    ],
    "summary": "A cultural and commercial powerhouse along the Coromandel Coast, celebrated for UNESCO-listed Chola temples, classical arts, coastal heritage, and thriving metropolitan hubs.",
    "landmarks": [
      {
        "name": "Brihadeeswarar Temple",
        "location": "Thanjavur",
        "icon": "temple",
        "description": "An 11th-century Chola granite masterpiece and UNESCO World Heritage Site renowned for its towering 66-metre vimana.",
        "image": brihadeeswararImg
      },
      {
        "name": "Meenakshi Amman Temple",
        "location": "Madurai",
        "icon": "temple",
        "description": "A historic Dravidian temple complex celebrated for its intricately sculpted gopurams and sacred temple tanks.",
        "image": meenakshiImg
      },
      {
        "name": "Ooty",
        "location": "Nilgiris",
        "icon": "mountain",
        "description": "A serene Nilgiri hill station famed for misty tea estates, botanical gardens, and scenic mountain railways.",
        "image": ootyImg
      },
      {
        "name": "Kanyakumari",
        "location": "Southern Tip",
        "icon": "lighthouse",
        "description": "India\u2019s southernmost coastal landmark where the Bay of Bengal, Indian Ocean, and Arabian Sea converge.",
        "image": kanyakumariImg
      }
    ]
  },
  {
    "id": "karnataka",
    "name": "Karnataka",
    "type": "State",
    "capital": {
      "name": "Bengaluru",
      "x": 209.4,
      "y": 382.2,
      "labelDx": 14,
      "labelDy": -6,
      "anchor": "start"
    },
    "color": "#648A78",
    "labelPos": {
      "x": 142,
      "y": 320
    },
    "path": "M 194.2,206.8 L 200.5,208.9 L 204.2,208.0 L 209.3,210.1 L 204.7,216.3 L 205.4,231.3 L 192.2,229.4 L 183.5,232.2 L 181.2,236.0 L 184.0,245.0 L 181.5,246.3 L 181.5,256.4 L 183.0,261.9 L 187.4,263.7 L 186.1,267.1 L 187.7,271.5 L 185.5,276.9 L 179.2,277.9 L 170.0,273.8 L 168.1,279.2 L 173.4,280.2 L 171.8,289.3 L 168.8,295.0 L 168.3,299.0 L 170.3,302.6 L 175.0,304.7 L 174.2,311.9 L 180.2,317.7 L 185.7,318.2 L 186.8,312.5 L 198.0,315.7 L 200.2,312.5 L 203.6,314.8 L 204.9,321.7 L 199.4,320.8 L 199.2,328.8 L 201.4,332.4 L 199.6,334.5 L 195.8,328.1 L 188.5,329.1 L 181.3,326.5 L 180.1,319.6 L 174.7,321.1 L 177.4,324.8 L 176.5,328.1 L 182.0,333.1 L 178.8,338.5 L 183.1,342.8 L 187.7,339.6 L 188.9,336.3 L 196.1,338.2 L 201.4,337.7 L 203.2,342.0 L 202.5,345.9 L 218.6,338.9 L 220.2,334.0 L 227.9,331.8 L 229.5,336.2 L 235.1,336.7 L 235.4,344.2 L 239.5,348.6 L 239.2,351.7 L 249.3,350.7 L 247.5,362.2 L 251.4,365.0 L 258.5,366.7 L 252.6,382.0 L 247.0,383.8 L 244.9,387.9 L 242.0,387.8 L 240.9,393.0 L 236.1,391.8 L 232.3,388.3 L 228.4,389.1 L 225.9,386.3 L 221.1,387.6 L 216.5,397.5 L 209.7,397.7 L 209.0,405.5 L 211.4,406.9 L 210.4,413.0 L 203.3,419.3 L 204.9,421.7 L 210.2,421.2 L 216.9,423.8 L 218.3,426.0 L 213.4,434.2 L 204.4,434.6 L 201.1,443.6 L 194.4,441.5 L 185.4,443.3 L 180.5,441.2 L 175.4,442.2 L 171.8,449.4 L 172.4,452.5 L 158.1,451.1 L 155.7,446.9 L 151.1,448.5 L 150.9,444.1 L 146.2,444.5 L 140.6,438.9 L 136.0,439.0 L 136.0,432.8 L 130.6,435.3 L 124.0,434.2 L 120.2,428.9 L 112.4,424.2 L 109.4,423.8 L 104.9,417.0 L 101.4,417.0 L 101.8,412.8 L 99.0,410.7 L 101.5,406.3 L 94.7,405.0 L 86.4,397.0 L 74.4,393.0 L 72.1,388.5 L 64.5,348.3 L 60.2,333.5 L 56.9,330.4 L 50.9,308.4 L 44.7,297.7 L 44.4,293.0 L 37.2,289.6 L 35.6,283.7 L 41.4,282.5 L 46.1,276.6 L 44.8,273.7 L 47.0,269.1 L 44.2,266.3 L 47.5,264.2 L 47.3,259.9 L 45.0,258.7 L 43.8,253.6 L 45.1,252.0 L 43.1,244.6 L 37.2,245.4 L 37.4,241.9 L 41.7,238.8 L 43.2,240.7 L 48.5,239.7 L 50.5,232.5 L 54.3,225.6 L 49.8,223.6 L 55.1,220.1 L 55.1,214.9 L 49.8,214.3 L 47.0,211.0 L 47.0,199.3 L 58.3,195.2 L 59.6,199.3 L 62.6,197.9 L 65.8,191.1 L 73.5,188.2 L 76.9,188.2 L 76.0,183.6 L 85.3,179.1 L 89.9,184.6 L 94.0,183.6 L 94.7,178.8 L 103.9,177.2 L 113.8,177.6 L 114.2,170.7 L 111.9,167.8 L 113.3,162.6 L 110.8,161.0 L 109.3,157.0 L 112.2,152.3 L 121.2,157.6 L 125.2,156.1 L 127.0,160.1 L 141.8,157.9 L 149.3,160.5 L 148.8,154.4 L 146.8,152.6 L 146.8,146.1 L 154.6,142.9 L 156.3,137.8 L 162.9,140.0 L 164.3,141.8 L 165.8,136.7 L 169.6,134.4 L 167.1,130.7 L 168.8,131.8 L 175.9,129.9 L 175.2,125.1 L 177.6,123.5 L 176.0,119.6 L 177.5,116.0 L 183.1,117.9 L 193.0,104.0 L 195.6,103.0 L 200.4,105.5 L 200.2,110.2 L 203.0,112.2 L 207.2,110.6 L 209.7,111.5 L 207.8,115.6 L 209.5,120.8 L 207.0,122.7 L 212.4,127.1 L 208.9,130.3 L 206.5,136.8 L 202.4,141.2 L 201.9,146.8 L 213.9,150.5 L 205.3,154.6 L 198.7,165.2 L 198.0,168.5 L 202.9,171.0 L 204.5,174.4 L 202.7,182.5 L 203.5,187.4 L 201.0,190.8 L 202.4,196.2 L 200.5,201.2 L 191.9,203.5 L 194.2,206.8 Z",
    "destinations": [
      {
        "name": "Hampi",
        "x": 153.2,
        "y": 261.6,
        "labelDx": 12,
        "labelDy": -8,
        "anchor": "start"
      },
      {
        "name": "Mysuru",
        "x": 162.8,
        "y": 416.2,
        "labelDx": 12,
        "labelDy": -8,
        "anchor": "start"
      }
    ],
    "summary": "Spanning the Deccan Plateau to the Arabian Sea, Karnataka blends royal Mysuru heritage and Vijayanagara stone monuments with lush Western Ghats coffee country.",
    "landmarks": [
      {
        "name": "Mysore Palace",
        "location": "Mysuru",
        "icon": "palace",
        "description": "A grand Indo-Saracenic royal residence celebrated for its ornate durbar halls, stained glass, and illuminated facade.",
        "image": mysorePalaceImg
      },
      {
        "name": "Hampi Heritage Ruins",
        "location": "Vijayanagara",
        "icon": "monument",
        "description": "A UNESCO World Heritage landscape of 14th-century stone temples, the iconic Stone Chariot, and boulder valleys.",
        "image": hampiImg
      },
      {
        "name": "Coorg (Kodagu)",
        "location": "Western Ghats",
        "icon": "mountain",
        "description": "Lush mist-covered highland coffee plantations, spice estates, and cascading waterfalls in southern Karnataka.",
        "image": coorgImg
      }
    ]
  },
  {
    "id": "kerala",
    "name": "Kerala",
    "type": "State",
    "capital": {
      "name": "Thiruvananthapuram",
      "x": 176.8,
      "y": 609.2,
      "labelDx": -14,
      "labelDy": 6,
      "anchor": "end"
    },
    "color": "#498287",
    "labelPos": {
      "x": 126,
      "y": 486
    },
    "path": "M 151.1,448.5 L 149.1,452.1 L 142.0,455.9 L 157.5,464.5 L 156.2,469.0 L 152.3,472.5 L 161.5,472.9 L 165.4,470.6 L 164.8,474.3 L 167.7,478.8 L 162.9,485.9 L 171.5,489.4 L 175.3,493.9 L 171.9,503.4 L 170.8,512.2 L 171.7,516.5 L 174.9,520.9 L 179.0,522.6 L 188.9,515.6 L 194.2,522.0 L 193.0,532.4 L 190.5,540.1 L 192.1,544.1 L 188.2,553.6 L 193.3,555.7 L 195.7,554.1 L 199.9,558.1 L 193.9,569.6 L 193.2,577.1 L 187.3,584.4 L 189.5,588.6 L 192.6,591.0 L 188.3,598.0 L 193.3,606.4 L 192.9,610.0 L 184.8,621.0 L 157.5,589.8 L 146.2,560.2 L 144.3,544.6 L 138.7,524.6 L 141.0,524.0 L 138.4,524.4 L 135.4,514.3 L 125.9,493.4 L 121.8,476.5 L 115.4,461.1 L 111.5,458.4 L 108.3,447.0 L 98.5,438.9 L 93.3,431.3 L 90.8,431.4 L 74.4,393.0 L 86.4,397.0 L 94.7,405.0 L 101.5,406.3 L 99.0,410.7 L 101.8,412.8 L 101.4,417.0 L 104.9,417.0 L 109.4,423.8 L 112.4,424.2 L 120.2,428.9 L 124.0,434.2 L 130.6,435.3 L 136.0,432.8 L 136.0,439.0 L 140.6,438.9 L 146.2,444.5 L 150.9,444.1 L 151.1,448.5 Z",
    "destinations": [
      {
        "name": "Munnar",
        "x": 182.9,
        "y": 529.3,
        "labelDx": -14,
        "labelDy": -10,
        "anchor": "end"
      },
      {
        "name": "Alleppey",
        "x": 147.2,
        "y": 559.5,
        "labelDx": -14,
        "labelDy": 4,
        "anchor": "end"
      }
    ],
    "summary": "Nestled between the Western Ghats and the Arabian Sea, Kerala is admired for its tranquil backwaters, mist-covered tea estates, and timeless coastal towns.",
    "landmarks": [
      {
        "name": "Alleppey Backwaters",
        "location": "Alappuzha",
        "icon": "waves",
        "description": "A tranquil network of palm-fringed lagoons, canals, and traditional wooden houseboats along the Malabar Coast.",
        "image": alleppeyImg
      },
      {
        "name": "Munnar Tea Gardens",
        "location": "Idukki",
        "icon": "mountain",
        "description": "A high-altitude Western Ghats hill station celebrated for emerald tea plantations and sweeping misty valleys.",
        "image": munnarImg
      },
      {
        "name": "Padmanabhaswamy Temple",
        "location": "Thiruvananthapuram",
        "icon": "temple",
        "description": "An ancient architectural landmark blending Kerala and Dravidian styles in the heart of the state capital.",
        "image": padmanabhaswamyImg
      }
    ]
  },
  {
    "id": "andhra-pradesh",
    "name": "Andhra Pradesh",
    "type": "State",
    "capital": {
      "name": "Amaravati",
      "x": 354.0,
      "y": 201.4,
      "labelDx": 14,
      "labelDy": 4,
      "anchor": "start"
    },
    "color": "#6C84A3",
    "labelPos": {
      "x": 296,
      "y": 256
    },
    "path": "M 341.8,351.9 L 339.1,355.7 L 332.4,355.8 L 330.3,353.3 L 325.8,362.2 L 319.0,364.6 L 318.3,368.5 L 313.7,369.4 L 312.8,365.6 L 305.4,366.7 L 305.6,363.4 L 299.1,363.6 L 300.6,371.1 L 293.0,374.4 L 290.3,372.7 L 290.6,375.4 L 287.0,379.7 L 278.7,376.3 L 273.6,375.8 L 266.6,378.0 L 260.2,381.2 L 258.8,391.8 L 249.8,399.8 L 244.4,397.8 L 240.9,393.0 L 242.0,387.8 L 244.9,387.9 L 247.0,383.8 L 252.6,382.0 L 258.5,366.7 L 251.4,365.0 L 247.5,362.2 L 249.3,350.7 L 239.2,351.7 L 239.5,348.6 L 235.4,344.2 L 235.1,336.7 L 229.5,336.2 L 227.9,331.8 L 220.2,334.0 L 218.6,338.9 L 202.5,345.9 L 203.2,342.0 L 201.4,337.7 L 196.1,338.2 L 188.9,336.3 L 187.7,339.6 L 183.1,342.8 L 178.8,338.5 L 182.0,333.1 L 176.5,328.1 L 177.4,324.8 L 174.7,321.1 L 180.1,319.6 L 181.3,326.5 L 188.5,329.1 L 195.8,328.1 L 199.6,334.5 L 201.4,332.4 L 199.2,328.8 L 199.4,320.8 L 204.9,321.7 L 203.6,314.8 L 200.2,312.5 L 198.0,315.7 L 186.8,312.5 L 185.7,318.2 L 180.2,317.7 L 174.2,311.9 L 175.0,304.7 L 170.3,302.6 L 168.3,299.0 L 168.8,295.0 L 171.8,289.3 L 173.4,280.2 L 168.1,279.2 L 170.0,273.8 L 179.2,277.9 L 185.5,276.9 L 187.7,271.5 L 186.1,267.1 L 187.4,263.7 L 183.0,261.9 L 181.5,256.4 L 181.5,246.3 L 184.0,245.0 L 181.2,236.0 L 183.5,232.2 L 192.2,229.4 L 212.6,233.5 L 219.7,234.1 L 223.9,232.4 L 233.6,235.7 L 238.1,234.9 L 242.1,227.2 L 249.8,223.8 L 256.7,225.4 L 259.2,223.3 L 266.1,227.2 L 275.1,221.4 L 274.2,218.3 L 280.4,215.3 L 286.8,216.9 L 289.6,216.1 L 289.8,201.5 L 291.7,198.8 L 299.7,198.0 L 301.1,196.0 L 318.2,190.6 L 322.4,192.0 L 325.9,195.2 L 331.2,189.6 L 331.2,178.1 L 337.7,175.5 L 343.7,177.9 L 344.4,182.8 L 356.7,188.5 L 356.4,185.2 L 358.3,180.7 L 354.9,178.6 L 346.5,177.8 L 353.5,173.1 L 357.2,168.8 L 370.3,174.6 L 371.9,173.0 L 372.1,168.4 L 375.1,165.4 L 377.7,166.8 L 386.6,164.8 L 387.4,160.0 L 391.6,160.4 L 393.3,155.7 L 379.0,150.1 L 373.6,144.0 L 372.4,139.1 L 376.7,136.8 L 380.9,139.2 L 382.2,135.9 L 386.2,132.8 L 391.1,135.2 L 408.6,134.6 L 418.1,127.8 L 426.5,124.9 L 429.1,122.0 L 435.8,122.9 L 439.9,125.9 L 443.3,123.3 L 444.9,116.8 L 443.1,116.1 L 446.5,106.8 L 445.4,104.1 L 451.6,98.6 L 457.5,106.9 L 456.6,111.4 L 465.8,108.1 L 467.5,102.5 L 471.8,106.1 L 475.5,107.1 L 480.9,105.0 L 478.0,102.2 L 479.2,97.7 L 477.0,94.5 L 483.7,85.5 L 487.2,87.1 L 497.5,81.0 L 492.8,75.8 L 494.3,73.6 L 499.8,76.8 L 500.9,72.8 L 509.9,69.5 L 514.5,79.1 L 514.0,74.9 L 516.3,73.6 L 521.2,83.9 L 528.3,83.8 L 531.0,86.9 L 537.7,84.8 L 542.4,85.3 L 552.0,72.0 L 555.8,73.3 L 557.4,70.2 L 561.3,68.5 L 564.4,70.7 L 544.1,97.2 L 533.9,106.5 L 532.9,109.6 L 509.9,121.5 L 497.8,132.9 L 494.2,139.6 L 485.0,148.0 L 454.4,163.9 L 443.3,173.7 L 439.8,179.9 L 439.8,182.9 L 445.4,184.0 L 443.1,199.1 L 413.4,211.7 L 405.4,209.9 L 397.4,210.1 L 391.1,213.4 L 388.6,217.0 L 385.3,228.9 L 378.7,235.3 L 378.4,240.2 L 374.9,242.1 L 369.6,242.6 L 366.8,234.4 L 362.1,233.5 L 355.0,235.2 L 344.1,241.8 L 340.9,246.3 L 338.7,254.5 L 334.6,259.9 L 330.5,278.2 L 333.9,292.0 L 338.2,299.8 L 334.9,318.0 L 335.7,327.6 L 341.1,340.8 L 340.0,347.2 L 341.8,351.9 Z M 436.7,190.0 L 440.7,192.2 L 440.9,190.8 L 436.7,190.0 Z",
    "destinations": [
      {
        "name": "Tirupati",
        "x": 299.7,
        "y": 348.6,
        "labelDx": 12,
        "labelDy": -6,
        "anchor": "start"
      },
      {
        "name": "Araku Valley",
        "x": 471.0,
        "y": 108.9,
        "labelDx": -12,
        "labelDy": -8,
        "anchor": "end"
      }
    ],
    "summary": "Stretching along the Bay of Bengal, Andhra Pradesh is home to revered hilltop shrines, scenic Eastern Ghats valleys, and vibrant maritime cities.",
    "landmarks": [
      {
        "name": "Tirumala Venkateswara Temple",
        "location": "Tirupati",
        "icon": "temple",
        "description": "A revered hilltop shrine nestled in the Seshachalam Hills, renowned for its golden vimana and Dravidian heritage.",
        "image": tirupatiImg
      },
      {
        "name": "Araku Valley",
        "location": "Visakhapatnam",
        "icon": "mountain",
        "description": "A picturesque Eastern Ghats valley famous for aromatic coffee estates, waterfalls, and ancient limestone caves.",
        "image": arakuImg
      },
      {
        "name": "Undavalli Caves",
        "location": "Amaravati Region",
        "icon": "monument",
        "description": "Monolithic 4th\u20135th century rock-cut cave temples carved into sandstone hillsides overlooking the Krishna River.",
        "image": undavalliImg
      }
    ]
  },
  {
    "id": "telangana",
    "name": "Telangana",
    "type": "State",
    "capital": {
      "name": "Hyderabad",
      "x": 253.5,
      "y": 157.0,
      "labelDx": -14,
      "labelDy": -6,
      "anchor": "end"
    },
    "color": "#C5A059",
    "labelPos": {
      "x": 268,
      "y": 106
    },
    "path": "M 318.9,45.0 L 321.8,48.5 L 325.7,50.5 L 327.4,54.2 L 325.0,66.4 L 321.5,69.3 L 325.5,72.8 L 326.5,81.4 L 324.2,83.4 L 334.3,90.9 L 342.1,88.8 L 346.9,94.4 L 351.0,93.4 L 360.0,98.9 L 363.4,103.1 L 365.5,109.8 L 365.9,116.9 L 370.7,115.1 L 371.4,118.4 L 377.0,117.1 L 376.5,123.1 L 378.8,136.0 L 382.2,135.9 L 380.9,139.2 L 376.7,136.8 L 372.4,139.1 L 373.6,144.0 L 379.0,150.1 L 393.3,155.7 L 391.6,160.4 L 387.4,160.0 L 386.6,164.8 L 377.7,166.8 L 375.1,165.4 L 372.1,168.4 L 371.9,173.0 L 370.3,174.6 L 357.2,168.8 L 353.5,173.1 L 346.5,177.8 L 354.9,178.6 L 358.3,180.7 L 356.4,185.2 L 356.7,188.5 L 344.4,182.8 L 343.7,177.9 L 337.7,175.5 L 331.2,178.1 L 331.2,189.6 L 325.9,195.2 L 322.4,192.0 L 318.2,190.6 L 301.1,196.0 L 299.7,198.0 L 291.7,198.8 L 289.8,201.5 L 289.6,216.1 L 286.8,216.9 L 280.4,215.3 L 274.2,218.3 L 275.1,221.4 L 266.1,227.2 L 259.2,223.3 L 256.7,225.4 L 249.8,223.8 L 242.1,227.2 L 238.1,234.9 L 233.6,235.7 L 223.9,232.4 L 219.7,234.1 L 205.4,231.3 L 204.7,216.3 L 209.3,210.1 L 204.2,208.0 L 200.5,208.9 L 194.2,206.8 L 191.9,203.5 L 200.5,201.2 L 202.4,196.2 L 201.0,190.8 L 203.5,187.4 L 202.7,182.5 L 204.5,174.4 L 202.9,171.0 L 198.0,168.5 L 198.7,165.2 L 205.3,154.6 L 213.9,150.5 L 201.9,146.8 L 202.4,141.2 L 206.5,136.8 L 208.9,130.3 L 212.4,127.1 L 207.0,122.7 L 209.5,120.8 L 207.8,115.6 L 209.7,111.5 L 207.2,110.6 L 205.9,106.6 L 208.9,102.8 L 209.5,97.5 L 216.5,97.2 L 216.1,91.6 L 218.9,90.7 L 221.5,84.5 L 226.9,82.5 L 221.7,79.2 L 219.4,70.8 L 222.5,65.3 L 222.6,59.0 L 226.7,57.0 L 231.5,60.7 L 238.1,62.4 L 239.9,52.7 L 244.8,50.0 L 243.1,39.2 L 246.4,38.1 L 247.5,34.7 L 244.6,28.0 L 248.3,29.6 L 250.8,33.0 L 257.9,32.8 L 271.1,35.6 L 272.0,39.4 L 276.8,41.0 L 275.8,46.5 L 283.8,47.4 L 288.4,51.1 L 291.5,44.3 L 297.1,45.1 L 302.3,49.0 L 315.8,43.4 L 318.9,45.0 Z",
    "destinations": [
      {
        "name": "Nagarjuna Sagar",
        "x": 294.3,
        "y": 198.3,
        "labelDx": 12,
        "labelDy": 10,
        "anchor": "start"
      },
      {
        "name": "Warangal",
        "x": 308.4,
        "y": 127.2,
        "labelDx": 12,
        "labelDy": -8,
        "anchor": "start"
      }
    ],
    "summary": "Positioned at the heart of the Deccan, Telangana unites centuries-old Qutb Shahi monuments and bustling heritage bazaars with modern urban dynamism.",
    "landmarks": [
      {
        "name": "Charminar",
        "location": "Hyderabad",
        "icon": "monument",
        "description": "The iconic 1591 four-minaret monument standing at the cultural heart of Hyderabad\u2019s historic Old City.",
        "image": charminarImg
      },
      {
        "name": "Golconda Fort",
        "location": "Hyderabad",
        "icon": "fort",
        "description": "A 16th-century granite citadel celebrated for its acoustic engineering, royal pavilions, and panoramic views.",
        "image": golcondaImg
      },
      {
        "name": "Thousand Pillar Temple",
        "location": "Warangal",
        "icon": "temple",
        "description": "A 12th-century Kakatiya-era star-shaped temple famed for its finely carved stone pillars and Nandi monolith.",
        "image": thousandPillarImg
      }
    ]
  },
  {
    "id": "puducherry",
    "name": "Puducherry",
    "type": "Union Territory",
    "capital": {
      "name": "Puducherry",
      "x": 319.0,
      "y": 434.7,
      "labelDx": -16,
      "labelDy": 2,
      "anchor": "end"
    },
    "color": "#96687E",
    "isEnclave": true,
    "enclavePos": {
      "x": 320.3,
      "y": 435.1
    },
    "path": "M 312.9,437.9 L 317.8,433.8 L 320.6,434.0 L 319.0,439.7 L 312.9,437.9 Z M 314.8,486.4 L 316.0,483.0 L 321.1,483.5 L 321.0,491.6 L 319.5,488.9 L 314.8,486.4 Z M 108.4,445.9 L 107.5,446.1 L 107.7,445.1 L 108.4,445.9 Z M 436.7,190.0 L 440.9,190.8 L 440.7,192.2 L 439.4,191.0 L 437.4,190.8 L 436.7,190.0 Z",
    "destinations": [
      {
        "name": "Auroville",
        "x": 319.1,
        "y": 431.4,
        "labelDx": 26,
        "labelDy": -14,
        "anchor": "start"
      },
      {
        "name": "White Town",
        "x": 320.3,
        "y": 435.1,
        "labelDx": 26,
        "labelDy": 14,
        "anchor": "start"
      }
    ],
    "summary": "A serene coastal enclave on the Bay of Bengal, admired for its French-colonial streetscapes, tranquil seafront promenade, and international spiritual township.",
    "landmarks": [
      {
        "name": "White Town & Promenade",
        "location": "Puducherry",
        "icon": "lighthouse",
        "description": "Tree-lined colonial boulevards, mustard-hued heritage villas, and a scenic seafront walkway along the Bay of Bengal.",
        "image": whitetownImg
      },
      {
        "name": "Matrimandir, Auroville",
        "location": "Auroville",
        "icon": "dome",
        "description": "An iconic golden geodesic dome set amid tranquil gardens, serving as the peaceful centrepiece of Auroville.",
        "image": aurovilleImg
      },
      {
        "name": "Manakula Vinayagar Temple",
        "location": "Puducherry",
        "icon": "temple",
        "description": "A historic coastal shrine admired for its golden spire, intricate stucco work, and centuries-old heritage.",
        "image": manakulaImg
      }
    ]
  }
]
