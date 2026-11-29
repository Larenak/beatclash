// minimp3-wasm 0.1.0 (Apache-2.0), with minimp3 (CC0-1.0). See minimp3-LICENSE.txt.
// https://github.com/bashi/minimp3-wasm
// decoder.opt.wasm translated by Binaryen 132: wasm2js decoder.opt.wasm -O3.
// Exported as a factory, with data segments initialized in that decoder's memory.

  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(bufferView) {
  base64DecodeToExistingUint8Array(bufferView, 7728, "RKwAAIC7AAAAfQAAAAAAAAAECAwQFBgcICgwOEBIUAAECAwQFBgcICgwOEBIUAAQGBwgKDA4QEhQWGBwgAAQFBgcICgwOEBQYHCAoAAQGBwgKDA4QFBgcICgwAAQIDBAUGBwgJCgsMDQ4AAAAAAAAAYGBgYGBggKDA4QFBgcICYuNDxEOjYADAwMDAwMEBQYHCAoMDhATFoCAgICAgAGBgYGBgYICgwOEBQYHCAmLjQ8RDo2AAYGBgYGBggKDA4QEhYaICYuNj5GTCQABgYGBgYGCAoMDhAUGBwgJi40PEQ6NgAEBAQEBAQGBggICgwQFBgcIioyNkyeAAQEBAQEBAYGBggKDBASFhwiKC42NsAABAQEBAQEBgYICgwQFBgeJi44RFRmGg==");
  base64DecodeToExistingUint8Array(bufferView, 8032, "BAQEBAQEBAQEBgYGCAgICgoKDAwMDg4OEhISGBgYHh4eKCgoEhISAAgICAgICAgICAwMDBAQEBQUFBgYGBwcHCQkJAICAgICAgICAhoaGgAEBAQEBAQEBAQGBgYGBgYICAgKCgoODg4SEhIaGhogICAqKioSEhIABAQEBAQEBAQEBgYGCAgICgoKDAwMDg4OEhISGBgYICAgLCwsDAwMAAQEBAQEBAQEBAYGBggICAoKCgwMDA4ODhISEhgYGB4eHigoKBISEgAEBAQEBAQEBAQEBAQGBgYICAgKCgoMDAwODg4SEhIWFhYeHh44ODgABAQEBAQEBAQEBAQEBgYGBgYGCgoKDAwMDg4OEBAQFBQUGhoaQkJCAAQEBAQEBAQEBAQEBAYGBggICAwMDBAQEBQUFBoaGiIiIioqKgwMDAAGBgYGBgYGBgYICAgKCgoMDAwODg4SEhIYGBgeHh4oKCgSEhIAAAAADAwMBAQECAgIDAwMEBAQFBQUGBgYHBwcJCQkAgICAgICAgICGhoaAAYGBgYGBgYGBgYGBggICAoKCg4ODhISEhoaGiAgICoqKhISEgAAAAAGBgYGBgYGBgYICAgKCgoMDAwODg4SEhIYGBggICAsLCwMDAwAAAAABgYGBgYGBgYGCAgICgoKDAwMDg4OEhISGBgYHh4eKCgoEhISAAAAAAQEBAQEBAYGBAQEBgYGCAgICgoKDAwMDg4OEhISFhYWHh4eODg4AAAEBAQEBAQGBgQEBAYGBgYGBgoKCgwMDA4ODhAQEBQUFBoaGkJCQgAABAQEBAQEBgYEBAQGBgYICAgMDAwQEBAUFBQaGhoiIiIqKioMDAwAAAYFBQUGBQUFBgUHAwsKAAAHBwcABgYGAwgIBQAICQYMBgkJCQYJDAYPEgAABg8MAAYMCQYGEgkACQkGDAkJCQkJCQwGEhIAAAwMDAAMCQkGDwwJ");
  base64DecodeToExistingUint8Array(bufferView, 8769, "AQIDDAUGBwkKCw0ODxITBQUEBAUFBAEEAwEBBQYGAQQEBAEEAwEBAQEBAQICAwMDAg==");
  base64DecodeToExistingUint8Array(bufferView, 8834, "gDD9RFcw8wQ1MPA3GDA=");
  base64DecodeToExistingUint8Array(bufferView, 8912, "EQMRAxEDEQMQAxADEAMQAwECAQIBAgECAQIBAgECAQIAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQH/IQUSBQIFEQMRAxEDEQMQAxADEAMQAwEDAQMBAwEDAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEiASABAf8hBRIFAgUBAwEDAQMBAxECEQIRAhECEQIRAhECEQIQAhACEAIQAhACEAIQAhACAAIAAgACAAIAAgACAAIAAiIBIAED/8L+of6R/hEDEQMRAxEDEAMQAxADEAMBAwEDAQMBAwABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABMwMyAyMCIwITARMBEwETATECMAIDAiICIQESASABAgEC/+H+MQUTBSIFIAUhBCEEEgQSBAIEAgQQAxADEAMQAxECEQIRAhECEQIRAhECEQIBAwEDAQMBAwADAAMAAwADMwIwAjIBMgEjAQMBBP9j/iP+4v0SBcH9EQQRBBADEAMQAxADAQMBAwEDAQMAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAYH+cf5TBEQEUgQlBFEDUQMVAxUDUARDBAUDBQM0BDMEVQFUAUUBNQFCAyQDQQJBAhQCFAIEAgQCQAMyAyMDMAMxAjECEwITAgMCIgIhASEBIAECAQT/U/4T/tH9IQQhBBIEEgQRAhECEQIRAhECEQIRAhECEAMQAxADEAMBAwEDAQMBAwACAAIAAgACAAIAAgACAAKC/jUEYf5SBCUEUARRA1EDFQMVA0MENAQFBDMEQgNCA1UCRQJUAVQBUwFEASQDQQMUAhQCQAMEAzIDIwMxAxMDMAMDAyIBIgEiASIBIAECAQP/o/5i/kH+Mf4xBRMFIf4iBSAFIQQhBBIEEgQCBAIEEQMRAxEDEQMQAxADEAMQAwEDAQMBAwEDAAMAAwADAAPB/lMDNQOx/kQDUgMlA1EDVQFUAUUBUAEVAhUCQwJDAjQCNAIFA0ADQgIkAjMCBAJBARQBMgEjATABAwEF/8T9I/3C/KH8kfwRBBEEEAMQAxADEAMBAwEDAQMBAwABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAf7x/eH9dAVHBWUFVgVzBTcFZAXR/TYFcgRyBCcEJwRGBXAFBwQHBCYEJgRUBVMFYARgBDUFRAVxA3EDcQNxA3cBdgFnAXUBVwFmAVUBRQEXAxcDYwRiBEH9UQQVBDH9YQNhAxYDFgMGAwYDUAQFBFIBJQFDATQB4fzR/EEDFAMEAzIDIwMwA0IBJAEzAUABMQITAgMCIgIhARIBIAECAQX/8/2j/VP9A/3B/LL8EgUhBCEEIAUCBREDEQMRAxEDEAMQAxADEAMBAwEDAQMBAwACAAIAAgACAAIAAgACAAJ3BXYFZwVXBWYFdAVHBQH+ZQVWBXMEcwQ3BDcEZARkBFQFRQVTBTUFcgNyA3IDcgMnAycDJwMnA0YERgRwBHAEdQFVARcCFwJxAwcDYwM2AwYDsf1EAVIBYf1RAyYCJgJiA2ADYQJhAiUBUAEWAhYCFQNDAwUDEf1CAyQDNAEzAUEDFANAAwQDMgIyAiMCIwIxARMBMAIDAiIBIgEE/3P+I/7T/ZL9c/0x/SH9Ev0xBRMFIgUhBCEEEgQSBCAFAgUABAAEEQMRAxEDEQMQAxADEAMQAwEDAQMBAwEDgf5nBHUEVwRmBHQERwRWBGUDZQNzA3MDNwRVBHIDcgN3AXYBJwNkA0YDcQMXAzH+YwM2A3ABBwFUA0UDRAPh/WICYgImAiYCYAFQARYCFgJhAwYDUwM1A1IDJQNRAhUCQwI0AgUDQANCAkICJAIkAkECQQIzARQBMgEjAQQCMAIDAQMBBv/F9zX2NPWj9GL0QfQx9BEEEQQQBBAEAQMBAwEDAQMAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQH95PtD+wP7svqD+kP6Afry+dL5svmR+YL5YvlC+SH5Evnx+OL4wvii+B0Ggfhx+GH4UfjDBsIGLAa1BkH4wQYcBjH4DAYh+BH4swY7BgH4sgbx90oG4fdJBtH3KwUrBbEFsQUbBRsFsAYLBmkGpAajBjoGlQZZBqIFogUqBSoF9Pwz/HL8/wT+BP0E7gT8BO0E+wS/BOwEzQRB/M4DzgPdA90DUfzfAt4B3gHvAc8B+gGeAfH76wO+A/kDnwOuA9sDvQOvAdwB+ASPBMwEYfvoBFH7fwN/A60DrQPaBMsEvARvBPYD9gPqAekB9wHnAY4D9QPZA50DXwN+A8oDuwP0A08Dwfo/A/MC8wLYA40DrAFuAfICLwKR+vAC5gHJAZwD5QO6AroC1wN9A+QC5AKMA20D4wLjApsCmwK5A6oD8QEfAQ8BDwGrAl4CTgLIAtYCPgIuAS4B4gLgAuEBHgEOAtUCXQLHAnwC1AK4AosCTQKpApoCxgJsAdMBPQK3AtIB0gEtAdEBewF7AcUCXAKZAqcCPAE8AXoCeQK0AbQB0AENAagBigHEAUwBtgFrAVsBmAGJAcABSwGmAWoBlwGIAaUBWgGWAYcBeAF3AWcBoQUaBcH2CgWx9jkFofaR9pIFKQWB9oMFOAVx9mH2UfaRBJEEGQQZBJAFCQWEBUgFJwVB9oIEggQoBCgEgQSBBKABhgFoAZQBkwGFAVgBdgF1AVcBZgF0AUcBZQFWATcBZAFGAXMFcgVxBHEEFwQXBFUFcAUHBWMFNgVUBUUFYgUmBVMFGAMYAxgDGAOABIAECAQIBGEEYQQWBBYEYARgBAYEBgSx9FIEJQRQBFEDUQMVAxUDQwQ0BAUEQgQkBDMEQQNBAzUBRAEUAhQCQAMEAzIDIwMxAjECEwIwAgMCIgIhARIBIAECAQb/ZfvV+dT4NPi09zP34/aT9lP2Evby9dH1wvWh9SIFIQUSBSAFAgURAxEDEQMRAxAEEAQBBAEEAAMAAwADAAMC/eL8wvyi/IH8cfxh/FH8Qfwx/CH8EfwB/PH74fvS+7wGbwax+6H7XwbnBn4GygasBrsGkfv0Bk8G8wY/Bo0GbgbyBi8GgfvxBh8GyQacBuUGugarBl4G1wZ9BuQGTgbIBowG4wbWBm0GPga5BpsG4gaqBi4G4QYeBnH71QZdBv8C/gLvAv0C7gHuAd8C/ALPAu0C3gL7Ar8BvwHsAs4C3QH6Aa8B6wG+AdwBzQH5AZ8BrgHbAb0B+AGPAcwB6QGeAfcBfwHaAa0BywH2AfYB6gLwAugBjgH1AdkBnQHYAeYBDwHgAQ4BYfpR+k0FQfox+iH6PQUtBRH60QW3BXsFHQUB+lwFqAWKBcQFTAW2BWsF8fnDBTwFpwV6BWoF4fksBCwEwgW1BccBfAHUAbgBiwGpAZoBxgFsAdMB0gHQAcUBDQGZAcABDAGwAVsFwQWYBYkFHAW0BUsFpgWzBZcFOwQ7BHkFiAWyBaUFKwQrBFoFsQUbBBsECwWWBWkFpAVKBYcFeAWjBToEOgSVBFkEogQqBKEEGgRR+IYEaASUBEkEkwQ5BEH4hQRYBKABCgF3AZABkgR2BGcEKQQZAxkDkQQJBIQESAR1BFcEgwQ4BGYEdASCA4IDKAMoA4EDgQMYAxgDRwSABAgEZQRWBHMENwRkBHIDJwNGA3EDVQMXA/H2YwNwAQcBNgNUA0UDYgMmA2EDofZTA2ABBgEWAhYCNQNEA1ICUgIlAiUCUQJRAhUCFQJQAwUDQwJDAjQCQgIkAjMCFAEUAUECQAIyASMBBAIwAjEBMQETAQMBBf+E/Pb3xPX09HP0MfQh9BEEEQQQBBAEAQMBAwEDAQMAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQABAAEAAQH+8f3h/dH9+gXB/bH9+AX3BX8F9gVvBf8D/wP/A/8D9QVfBfQE9ARPBE8EPwQ/BA8EDwTzBaT9LwMvAy8DLwP+Ae8B/QHfAfwBzwH7Ab8BrwH5AZ8BjwEi/fL87gTR/OsE3ATB/OoEzASx/KH8rASR/OUE2wPbA+wCAf3tAe0BzgHdAZ4BngGuAp0C3gG+Ac0BvQHaAa0B5wHKAZwB1wHyBPAE8QPxAx8DHwMF/AT7VPrT+XP5I/nj+KL4c/gz+OkE6QTLBbwF6AWOBdkFfgW7BdgFjQXmBW4EbgTJBMkEugWrBV4FfQXkBOQETgXIBYwEjATjBOME1gTWBG0FuQWB+h4ETQRx+rcEYfo+Az4D4AQOBNUEXQTHBHwE1AS4BJsBqgGLAZoBewENAakExgRsBNMExQRcBNAD0AOoBIoEmQTEBGsEpwTDA8MDkfnBAwwDgfkuAi4C4gPhA7UBmAGJAZcBPQPSAy0DHQOzAzH50QLRAnkBiAFMA7YDPAN6A8ICwgIsA1sDHAPAA7QDSwOmA2oDOwI7AoH4sgIrArECpQFaARsCGwKwAwsDlgNpA6QDSgOHA3gDOgI6AqMDlQOiAqIC8fUaBuH1SQbR9XYGKgUqBaEFoQWgBgoGkwY5BoUGWAaSBZIFKQUpBWcGkAaRBZEFGQUZBQkGhAZIBlcGgwY4BmYGggYoBSgFdAZHBoEFgQUYBRgFCAUIBYAGZQZzBXMFNwU3BVYGZAZyBXIFJwUnBUYGVQZwBXAFcQRxBHEEcQRZAYYBaAF3AZQBdQEXBEH1MfUh9SYEYQQWBBH1NQQB9VIEJQQVAxUDUQRQBAcBYwE2AVQBRQFiAWABBgFTAUQBQwQ0BAUEQgQkBDMEQQNBAxQDFANABAQEMgMyAyMDIwMxAjECEwITAjADAwMiAiICIQESASABAgED/8P+g/5C/iL+A/7/BP8E1fxl+1X6JPmU+BT4c/cz9+P2kvZz9jH2IvYhBRIFAfYRBBEEEAQQBAEEAQQABAAE/gPvA/0D3wP8A88D+wO/A68CrwL6A/kDnwKfAo8CjwL4A/cDfwJ/AvYC9gJvAm8C9QJfAvQCTwLzAj8C8gIvAh8CHwLxAw8Dwf2T/VP9E/3wAbL97gLtAt4C7ALOA90D6wO+A9wDzQPqA64D2wO9A8wD6QOeA9oDrQPLA7wD6AOOA9kDnQPnA34DygPR+8H7svtuBZH7nAXlBasFXgWB+30FTgXIBYwFcfvjBdYFbQU+BbkFmwWqBS4F4QUeBdUFXQXHBXwF1AW4BYsFrAG7AdgBjQHgAg4C0AHQAeYByQG6AdcB5AHiAU0FqQWaBcYFbAXTBT0F0gUtBdEFtwV7BR0FxQVcBagFigWZBcQFTAW2BWsFYfrDBTwFpwV6BcIFLAW1BVsFwQUNAcABmAWJBRwFtAVR+bMFQfmhBUsESwSmBWoFlwV5BTH5CQU7BDsEiASIBLIFpQUrBCsEWgWxBRsFlgVpBGkESgRKBAwBsAELAaABCgGQAaH4eASjBDoElQRZBKIEKgQaBIYEaAR3BJQESQSTBDkEpAGHAYUEWASSBHYEZwQpBJEEGQSEBEgEdQRXBIMEOARmBIIEKASBBHQERwQYBJH3ZQRWBHEEgfc3AzcDcwRyBCcDJwOAAQgBcAEHAWQDRgNVAxcDYwM2A1QDRQNiAyYDYQMWA/H2UwM1A0QDYAEGAVIDJQNRA6H2FQIVAkMDNANQAQUBQgIkAjMCQQIUAhQCQAMEAzICMgIjAiMCMQETATACAwIiASIBIAECAQAAAAAAAAAAgqLB0SwcTIwJCQkJCQkJCb7+3u5+Xp2dbT2tzQAAAAD87NzMvKycjHxsXEw8LBwMAAAgAEAAYgAAAIQAtADaACQBbAGqARoCiALqAgAAZgS0BbQFtAW0BbQFtAW0BbQFMgcyBzIHMgcyBzIHMgcyBw==");
  base64DecodeToExistingUint8Array(bufferView, 13312, "AQIDBAYICg0EBQYHCAkLDQAAAAAAAIC/F0UhwLp0isD1L8vAT8wIwY9xLsGQP1bBAACAwRvElcHTWqzB07XDwf/I28HvifTBzfcGwgT5E8IAAAAAAACAPxdFIUC6dIpA9S/LQE/MCEGPcS5BkD9WQQAAgEEbxJVB01qsQdO1w0H/yNtB74n0Qc33BkIE+RNCGEUhQt/YLkKBsTxCbMxKQkYnWULov2dCV5R2QmHRgkK6dIpCbTOSQr8MmkIAAKJCigyqQsMxskIXb7pC/sPCQvUvy0KAstNCKkvcQoL55EIgve1CnJX2QpiC/0LbQQRDT8wIQ31gDUM9/hFDaKUWQ9hVG0NpDyBD+dEkQ2WdKUOOcS5DVU4zQ5ozOENCIT1DMBdCQ0kVR0NyG0xDkilRQ5A/VkNUXVtDx4JgQ9GvZUNe5GpDVyBwQ6hjdUM8rnpDAACAQ3CsgkNlXIVD1g+IQ7rGikMIgY1Dtz6QQ8D/kkMbxJVDv4uYQ6VWm0PFJJ5DF/agQ5bKo0M5oqZD+nypQ9NarEO7O69DrR+yQ6QGtUOX8LdDgt26Q17NvUMlwMBD07XDQ2CuxkPIqclDBqjMQxOpz0PqrNJDiLPVQ+W82EP/yNtDztfeQ1Dp4UN//eRDVhToQ9It60PtSe5DomjxQ++J9EPPrfdDPNT6QzT9/UNZlABEWSsCRJnDA0QVXQVEzfcGRL6TCETmMApERc8LRNduDUScDw9EkLEQRLRUEkQE+RNEgJ4VRCZFF0Tz7BhE55UaRABAHEQ86x1EmpcfRBhFIUQ=");
  base64DecodeToExistingUint8Array(bufferView, 13926, "gD+MZVg+neZJP65nuz4pTCI/AAAAPwAAAD8pTCI/rme7Pp3mST+MZVg+AACAPw==");
  base64DecodeToExistingUint8Array(bufferView, 13984, "qIRbP9i5YT/dGnM/gbp7P0Hafj/9yH8/Zfl/P43/fz/+tQM/2obxPgJzoD50Rzo+HbDBPYbLJz0UoWg8MntyO6DBfz9Vz30/ie55P8smdD9eg2w/JBNjP4HoVz80GUs/Nb48PzyqMj2oqAU+WKJdPhz2mT4V78M+UGrsPniMCT/K1xs/e/MsPwAAgD8AAIA/AACAPwAAgD8AAIA/AACAP1XPfT9eg2w/NBlLPw==");
  base64DecodeToExistingUint8Array(bufferView, 14180, "qKgFPhXvwz7K1xs/Nb48PzQZSz+B6Fc/JBNjP16DbD/LJnQ/ie55P1XPfT+gwX8/e/MsP8rXGz94jAk/UGrsPhXvwz4c9pk+WKJdPqioBT48qjI9AAAAAAAAAAA0GUs/XoNsP1XPfT/K1xs/Fe/DPqioBT4AAAAAAAAAAEYKI0GFJwA/jZ4AP0IWWkCLZgE/eMIFP6+yA0Bb9AM/PyMRPxv5vT9o8gc/HZYlPzWwlT84mA0/gMRJPzv6eD86OxU/ScSHP57fVj9uXB8/JnncP+6ZPj89wCw/nDyjQAAAgL8AANBBAAD4wQAAUEMAAFpDAIDIQwDAAcQA8ABFAAD6RACglUUAaKzFAPDeRQA4ukUAOAtHAKgZxwB4kkcAAIC/AADAQQAADMIAAEpDAABeQwCArUMAQBHEAAACRQAA9EQASIpFALi3xQDA7kUAQKVFAP8DRwDYIMcANJJHAACAvwAAqEEAABjCAABEQwAAYUMAAJNDAEAhxABwAkUAoOxEAPB9RQDowsUA4PxFAIiORQCW+UYA/ifHAMORRwAAgL8AAJhBAAAkwgAAPkMAAGNDAAB0QwDAMcQAUAJFAMDjRACQZ0UA6M3FALAERgAAbEUAQOtGABUvx4AkkUcAAIC/AACIQQAANMIAADdDAABkQwAARUMAwELEALABRQBg2UQAcFFFALjYxQAgCkYAcDdFAALdRgAZNscAWpBHAACAvwAAgEEAAETCAAAwQwAAZEMAABlDAABUxACQAEUAgM1EAMA7RQA448UAzA5GAKD+RADkzkYABj3HgGOPRwAAAMAAAGBBAABUwgAAKUMAAGNDAADeQgDAZcQAAP5EAOC/RABwJkUAaO3FALQSRgBAh0QA7MBGANlDx4BBjkcAAADAAABQQQAAaMIAACFDAABgQwAAkEIAwHfEACD6RADAsEQAoBFFADD3xQDgFUYAAIxCACKzRgCNSseA9IxHAAAAwAAAMEEAAHzCAAAaQwAAXUMAABBCAACFxABA9UQAAKBEAMD6RABEAMYAWBhGAIB5xACKpUYAHlHHAH6LRwAAAMAAACBBAACIwgAAE0MAAFdDAAAAQAAgjsQA4O9EAGCNRACA00QArATGABwaRgCgBMUALJhGAIpXxwDfiUcAAEDAAAAQQQAAksIAAAtDAABQQwAA6MEAQJfEAMDpRACAckQAgK1EAMwIxgA8G0YAQE7FAA6LRgDKXceAF4hHAABAwAAAAEEAAJ7CAAAEQwAASEMAAGTCAGCgxAAg40QAgEZEAOCIRACYDMYAuBtGAKiNxQBsfEYA3WPHACqGRwAAgMAAAOBAAACqwgAA+kIAAD1DAACmwgCAqcQA4NtEAEAXRACAS0QADBDGAJwbRgDQtcUAUGNGAL5px4AWhEcAAIDAAADgQAAAtsIAAOpCAAAxQwAA1MIAgLLEAEDURAAAyUMAQAhEACATxgDwGkYAkN/FANBKRgBpb8cA34FHAACgwAAAwEAAAMLCAADeQgAAI0MAAP7CAEC7xABAzEQAADlDAACQQwDEFcYAuBlGAHAFxgD8MkYA3HTHAAp/Rw==");
}
function asmFunc(imports) {
 var buffer = new ArrayBuffer(131072);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var global$0 = 80896;
 var global$1 = 80896;
 function $0($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6 = Math_fround(0), $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0, $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = 0, $15_1 = 0, $16_1 = 0, $17_1 = Math_fround(0), $18_1 = Math_fround(0), $19_1 = 0, $20_1 = 0, $21_1 = 0, $22_1 = Math_fround(0), $23_1 = 0, $24_1 = 0, $25 = 0, $26 = 0, $27 = 0, $28 = 0, $29 = 0, $30 = 0, $31 = 0, $32 = 0, $33 = 0, $34 = 0, $35 = 0, $36 = Math_fround(0), $37 = 0, $38 = 0, $39 = 0, $40 = 0, $41 = 0, $42 = 0, $43 = 0, $44 = Math_fround(0), $45 = Math_fround(0), $46 = Math_fround(0), $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0), $50 = Math_fround(0), $51 = Math_fround(0), $52 = 0, $53 = 0, $54 = 0, $55 = 0, $56 = 0, $57 = 0, $58 = 0, $59 = 0, $60 = 0, $61 = 0, $62 = 0, wasm2js_i32$0 = 0, wasm2js_i32$1 = 0;
  $11_1 = global$0 - 16400 | 0;
  global$0 = $11_1;
  block10 : {
   block1 : {
    block3 : {
     block2 : {
      if (($1_1 | 0) >= 5) {
       block : {
        if (HEAPU8[7192] != 255) {
         break block
        }
        if (!$1(7192, $0_1)) {
         break block
        }
        $4_1 = $2($0_1, HEAP32[1797]);
        if (HEAPU8[$0_1 + 2 | 0] & 2) {
         $5_1 = (HEAPU8[$0_1 + 1 | 0] & 6) == 6 ? 4 : 1
        } else {
         $5_1 = 0
        }
        $12_1 = $5_1 + $4_1 | 0;
        if (($1_1 | 0) == ($12_1 | 0)) {
         $12_1 = $1_1;
         break block1;
        }
        if (($12_1 + 4 | 0) > ($1_1 | 0)) {
         break block
        }
        $4_1 = $1($0_1, $0_1 + $12_1 | 0);
        if (!$12_1) {
         break block
        }
        if ($4_1) {
         break block1
        }
       }
       $3(1040, 6668);
       $8_1 = $1_1 - 4 | 0;
       break block2;
      }
      $3(1040, 6668);
      $8_1 = $1_1 - 4 | 0;
      if (($8_1 | 0) <= 0) {
       break block3
      }
     }
     $20_1 = 8;
     $5_1 = $0_1;
     while (1) {
      if ($4($5_1)) {
       $10_1 = 0;
       $4_1 = $2($5_1, 0);
       if (HEAPU8[$5_1 + 2 | 0] & 2) {
        $7_1 = (HEAPU8[$5_1 + 1 | 0] & 6) == 6 ? 4 : 1
       } else {
        $7_1 = 0
       }
       $12_1 = $4_1 + $7_1 | 0;
       block9 : {
        block7 : {
         block8 : {
          block5 : {
           block4 : {
            if ($4_1) {
             break block4
            }
            $7_1 = 4;
            $9_1 = $20_1;
            while (1) {
             if (($9_1 | 0) >= ($8_1 | 0)) {
              break block5
             }
             $4_1 = $5_1 + $7_1 | 0;
             block6 : {
              if (!$1($5_1, $4_1)) {
               $4_1 = 0;
               break block6;
              }
              $15_1 = 0;
              $10_1 = 0;
              if (HEAPU8[$5_1 + 2 | 0] & 2) {
               $10_1 = (HEAPU8[$5_1 + 1 | 0] & 6) == 6 ? 4 : 1
              }
              if (HEAPU8[$4_1 + 2 | 0] & 2) {
               $15_1 = (HEAPU8[$4_1 + 1 | 0] & 6) == 6 ? 4 : 1
              }
              $4_1 = 0;
              $15_1 = ($15_1 - $10_1 | 0) + $9_1 | 0;
              if (($15_1 + 4 | 0) > ($1_1 | 0)) {
               break block6
              }
              if (!$1($5_1, $0_1 + $15_1 | 0)) {
               break block6
              }
              $4_1 = $7_1 - $10_1 | 0;
              HEAP32[1797] = $4_1;
              $12_1 = $7_1;
             }
             $10_1 = !$4_1;
             $7_1 = $7_1 + 1 | 0;
             if ($7_1 >>> 0 > 2303) {
              break block4
             }
             $9_1 = $9_1 + 2 | 0;
             if ($10_1) {
              continue
             }
             break;
            };
           }
           if ($10_1) {
            break block5
           }
           $7_1 = $12_1 + $16_1 | 0;
           if (($7_1 | 0) > ($1_1 | 0)) {
            break block5
           }
           $15_1 = $1_1 - $16_1 | 0;
           $19_1 = 0;
           $9_1 = 0;
           while (1) {
            $10_1 = $5_1 + $9_1 | 0;
            $28 = $2($10_1, $4_1);
            if (HEAPU8[$10_1 + 2 | 0] & 2) {
             $10_1 = (HEAPU8[$10_1 + 1 | 0] & 6) == 6 ? 4 : 1
            } else {
             $10_1 = 0
            }
            $9_1 = $10_1 + ($9_1 + $28 | 0) | 0;
            if (($15_1 | 0) >= ($9_1 + 4 | 0)) {
             if (!$1($5_1, $5_1 + $9_1 | 0)) {
              break block5
             }
             $19_1 = $19_1 - 1 | 0;
             if (($19_1 | 0) != -10) {
              continue
             }
             break block7;
            }
            break;
           };
           if ($19_1) {
            break block8
           }
          }
          if (($1_1 | 0) != ($12_1 | 0) | $16_1) {
           break block9
          }
          $12_1 = $1_1;
         }
         $7_1 = $12_1 + $16_1 | 0;
        }
        if (!$12_1 | ($1_1 | 0) < ($7_1 | 0)) {
         break block3
        }
        break block1;
       }
       HEAP32[1797] = 0;
      }
      $20_1 = $20_1 + 1 | 0;
      $5_1 = $5_1 + 1 | 0;
      $16_1 = $16_1 + 1 | 0;
      if (($16_1 | 0) != ($8_1 | 0)) {
       continue
      }
      break;
     };
     $16_1 = $8_1;
    }
    HEAP32[$3_1 >> 2] = $16_1;
    $5_1 = 0;
    break block10;
   }
   $23_1 = $0_1 + $16_1 | 0;
   HEAP32[1798] = HEAPU8[$23_1 | 0] | HEAPU8[$23_1 + 1 | 0] << 8 | (HEAPU8[$23_1 + 2 | 0] << 16 | HEAPU8[$23_1 + 3 | 0] << 24);
   HEAP32[$3_1 >> 2] = $12_1 + $16_1;
   HEAP32[$3_1 + 4 >> 2] = HEAPU8[$23_1 + 3 | 0] > 191 ? 1 : 2;
   $0_1 = HEAPU8[$23_1 + 1 | 0];
   HEAP32[$3_1 + 8 >> 2] = HEAP32[(HEAPU8[$23_1 + 2 | 0] & 12) + 7728 >> 2] >>> (($0_1 >>> 3 ^ -1) & 1) >>> (($0_1 >>> 4 ^ -1) & 1);
   $0_1 = 4 - (HEAPU8[$23_1 + 1 | 0] >>> 1 & 3) | 0;
   HEAP32[$3_1 + 12 >> 2] = $0_1;
   $1_1 = HEAPU8[$23_1 + 1 | 0];
   HEAP32[$3_1 + 16 >> 2] = HEAPU8[(Math_imul($1_1 >>> 3 & 1, 45) + Math_imul($1_1 >>> 1 & 3, 15) + (HEAPU8[$23_1 + 2 | 0] >>> 4) | 0) + 7729 | 0] << 1;
   if (!$2_1) {
    $5_1 = 384;
    $0_1 = HEAPU8[$23_1 + 1 | 0];
    if (($0_1 & 6) == 6) {
     break block10
    }
    $5_1 = 1152 >>> (($0_1 & 14) == 2) | 0;
    break block10;
   }
   $5_1 = 0;
   HEAP32[$11_1 + 16244 >> 2] = 0;
   HEAP32[$11_1 + 16240 >> 2] = $23_1 + 4;
   HEAP32[$11_1 + 16248 >> 2] = ($12_1 << 3) - 32;
   if (!(HEAP8[$23_1 + 1 | 0] & 1)) {
    $5($11_1 + 16240 | 0, 16);
    $0_1 = HEAP32[$3_1 + 12 >> 2];
   }
   if (($0_1 | 0) != 3) {
    break block10
   }
   $4_1 = 0;
   $0_1 = HEAPU8[$23_1 + 1 | 0];
   $1_1 = Math_imul(($0_1 >>> 3 & 1) + ($0_1 >>> 4 & 1) | 0, 3) + (HEAPU8[$23_1 + 2 | 0] >>> 2 & 3) | 0;
   $1_1 = $1_1 - (($1_1 | 0) != 0) | 0;
   $7_1 = HEAPU8[$23_1 + 3 | 0] > 191 ? 1 : 2;
   block11 : {
    if ($0_1 & 8) {
     $0_1 = $11_1 + 16240 | 0;
     $30 = $5($0_1, 9);
     $7_1 = $7_1 << 1;
     $4_1 = $5($0_1, $7_1 + 7 | 0);
     break block11;
    }
    $30 = $5($11_1 + 16240 | 0, $7_1 | 8) >>> $7_1 | 0;
   }
   $0_1 = Math_imul($1_1, 40);
   $12_1 = $0_1 + 8032 | 0;
   $15_1 = $0_1 + 8352 | 0;
   $16_1 = Math_imul($1_1, 23) + 7840 | 0;
   $5_1 = $11_1 + 2855 | 0;
   $10_1 = 0;
   block12 : {
    while (1) {
     $1_1 = HEAPU8[$23_1 + 3 | 0];
     $0_1 = $11_1 + 16240 | 0;
     $20_1 = $5($0_1, 12);
     HEAP16[$5_1 - 23 >> 1] = $20_1;
     $9_1 = $5($0_1, 9);
     HEAP16[$5_1 - 21 >> 1] = $9_1;
     if (($9_1 & 65535) >>> 0 > 288) {
      break block12
     }
     $9_1 = $1_1 >>> 0 > 191 ? $4_1 << 4 : $4_1;
     (wasm2js_i32$0 = $5_1 - 17 | 0, wasm2js_i32$1 = $5($0_1, 8)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
     $28 = $5($0_1, HEAPU8[$23_1 + 1 | 0] & 8 ? 4 : 9);
     $1_1 = $5_1 - 14 | 0;
     HEAP8[$1_1 | 0] = 22;
     HEAP8[$1_1 + 1 | 0] = 0;
     $4_1 = $5_1 - 27 | 0;
     HEAP32[$4_1 >> 2] = $16_1;
     $32 = $5_1 - 19 | 0;
     HEAP16[$32 >> 1] = $28;
     block14 : {
      if ($5($0_1, 1)) {
       $28 = $5_1 - 16 | 0;
       $25 = $5($0_1, 2);
       HEAP8[$28 | 0] = $25;
       if (!($25 & 255)) {
        break block12
       }
       $0_1 = $5($0_1, 1);
       $25 = $5_1 - 9 | 0;
       HEAP16[$25 >> 1] = 65287;
       HEAP8[$5_1 - 15 | 0] = $0_1;
       if (HEAPU8[$28 | 0] == 2) {
        $28 = $5_1 - 13 | 0;
        block13 : {
         if (!($0_1 & 255)) {
          HEAP32[$4_1 >> 2] = $12_1;
          HEAP8[$25 | 0] = 8;
          $4_1 = 39;
          $0_1 = 0;
          break block13;
         }
         HEAP32[$4_1 >> 2] = $15_1;
         $4_1 = 30;
         $0_1 = HEAPU8[$23_1 + 1 | 0] & 8 ? 8 : 6;
        }
        HEAP8[$28 | 0] = $4_1;
        HEAP8[$1_1 | 0] = $0_1;
        $9_1 = $9_1 & 3855;
       }
       $0_1 = $11_1 + 16240 | 0;
       $1_1 = $5($0_1, 10);
       (wasm2js_i32$0 = $5_1 - 6 | 0, wasm2js_i32$1 = $5($0_1, 3)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
       (wasm2js_i32$0 = $5_1 - 5 | 0, wasm2js_i32$1 = $5($0_1, 3)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
       (wasm2js_i32$0 = $5_1 - 4 | 0, wasm2js_i32$1 = $5($0_1, 3)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
       $4_1 = $1_1 << 5;
       break block14;
      }
      $0_1 = $5_1 - 16 | 0;
      HEAP8[$0_1 | 0] = 0;
      HEAP8[$0_1 + 1 | 0] = 0;
      $0_1 = $11_1 + 16240 | 0;
      $4_1 = $5($0_1, 15);
      (wasm2js_i32$0 = $5_1 - 9 | 0, wasm2js_i32$1 = $5($0_1, 4)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
      $0_1 = $5($0_1, 3);
      HEAP8[$5_1 - 7 | 0] = 255;
      HEAP8[$5_1 - 8 | 0] = $0_1;
     }
     HEAP8[$5_1 - 10 | 0] = $4_1 & 31;
     HEAP8[$5_1 - 12 | 0] = $4_1 >>> 10;
     HEAP8[$5_1 - 11 | 0] = $4_1 >>> 5 & 31;
     $10_1 = ($20_1 & 65535) + $10_1 | 0;
     $1_1 = $5_1 - 3 | 0;
     block15 : {
      if (HEAPU8[$23_1 + 1 | 0] & 8) {
       $0_1 = $5($11_1 + 16240 | 0, 1);
       break block15;
      }
      $0_1 = HEAPU16[$32 >> 1] > 499;
     }
     HEAP8[$1_1 | 0] = $0_1;
     $0_1 = $11_1 + 16240 | 0;
     (wasm2js_i32$0 = $5_1 - 2 | 0, wasm2js_i32$1 = $5($0_1, 1)), HEAP8[wasm2js_i32$0 | 0] = wasm2js_i32$1;
     $0_1 = $5($0_1, 1);
     HEAP8[$5_1 | 0] = $9_1 >>> 12 & 15;
     HEAP8[$5_1 - 1 | 0] = $0_1;
     $5_1 = $5_1 + 28 | 0;
     $4_1 = $9_1 << 4;
     $7_1 = $7_1 - 1 | 0;
     if ($7_1) {
      continue
     }
     break;
    };
    if (($30 | 0) < 0) {
     break block12
    }
    $0_1 = HEAP32[$11_1 + 16244 >> 2];
    $1_1 = HEAP32[$11_1 + 16248 >> 2];
    if (($0_1 + $10_1 | 0) > ($1_1 + ($30 << 3) | 0) | ($0_1 | 0) > ($1_1 | 0)) {
     break block12
    }
    $9_1 = 0;
    $33 = HEAP32[1796];
    $4_1 = $33 - $30 | 0;
    $5_1 = (($4_1 | 0) > 0 ? $4_1 : 0) + 7196 | 0;
    $4_1 = ($30 | 0) < ($33 | 0) ? $30 : $33;
    $5_1 = $10($11_1 + 12 | 0, $5_1, $4_1);
    $8_1 = HEAP32[$11_1 + 16240 >> 2] + (($0_1 | 0) / 8 | 0) | 0;
    $0_1 = ($1_1 - $0_1 | 0) / 8 | 0;
    $10($4_1 + $5_1 | 0, $8_1, $0_1);
    $0_1 = $0_1 + $4_1 << 3;
    HEAP32[$11_1 + 8 >> 2] = $0_1;
    HEAP32[$11_1 + 4 >> 2] = 0;
    HEAP32[$11_1 >> 2] = $5_1;
    if (($30 | 0) <= ($33 | 0)) {
     $52 = $11_1 + 7936 | 0;
     $53 = $11_1 + 16384 | 4;
     $0_1 = $11_1 + 16256 | 0;
     $41 = $0_1 | 4;
     $54 = $11_1 + 2940 | 0;
     $55 = $11_1 + 4020 | 0;
     $56 = $11_1 + 3016 | 0;
     $57 = $0_1 | 11;
     $31 = HEAP32[$3_1 + 4 >> 2];
     $58 = $11_1 + 12316 | 0;
     $59 = $0_1 | 8;
     $28 = $11_1 + 7708 | 0;
     $60 = $11_1 + 5244 | 0;
     $32 = $11_1 + 7548 | 0;
     while (1) {
      $25 = $3($54, 4608);
      $39 = Math_imul(Math_imul($31, $38), 28) + $11_1 | 0;
      $14_1 = $39 + 2828 | 0;
      $42 = ($31 | 0) <= 0;
      if (!$42) {
       $29 = 0;
       $24_1 = HEAP32[$11_1 + 4 >> 2];
       while (1) {
        $21_1 = Math_imul($29, 28) + $14_1 | 0;
        $0_1 = !HEAPU8[$21_1 + 13 | 0] + (HEAPU8[$21_1 + 14 | 0] != 0) | 0;
        $12_1 = Math_imul($29, 39) + $11_1 | 0;
        $16_1 = HEAPU16[$21_1 + 4 >> 1];
        $9_1 = HEAPU8[$21_1 + 25 | 0];
        block16 : {
         if (HEAPU8[7193] & 8) {
          $1_1 = HEAPU8[HEAPU16[$21_1 + 8 >> 1] + 8768 | 0];
          $4_1 = $1_1 & 3;
          HEAP8[$11_1 + 16387 | 0] = $4_1;
          HEAP8[$11_1 + 16386 | 0] = $4_1;
          $1_1 = $1_1 >>> 2 | 0;
          HEAP8[$11_1 + 16385 | 0] = $1_1;
          HEAP8[$11_1 + 16384 | 0] = $1_1;
          $1_1 = HEAPU8[$21_1 + 27 | 0];
          $7_1 = 0;
          break block16;
         }
         $4_1 = (HEAPU8[7195] & 16) >>> 4 & ($29 | 0) != 0;
         $7_1 = $4_1 ? 12 : 0;
         $1_1 = -16;
         $10_1 = HEAPU16[$21_1 + 8 >> 1] >>> $4_1 | 0;
         if (($10_1 | 0) < 0) {
          break block16
         }
         while (1) {
          $4_1 = 1;
          $5_1 = 3;
          while (1) {
           $15_1 = HEAPU8[($5_1 + $7_1 | 0) + 8784 | 0];
           HEAP8[($11_1 + 16384 | 0) + $5_1 | 0] = (($10_1 | 0) / ($4_1 | 0) | 0) % ($15_1 | 0);
           $4_1 = Math_imul($4_1, $15_1);
           $5_1 = $5_1 - 1 | 0;
           if (($5_1 | 0) != -1) {
            continue
           }
           break;
          };
          $7_1 = $7_1 + 4 | 0;
          $10_1 = $10_1 - $4_1 | 0;
          if (($10_1 | 0) >= 0) {
           continue
          }
          break;
         };
        }
        $10_1 = $21_1 + 13 | 0;
        $26 = $21_1 + 14 | 0;
        $15_1 = $12_1 + 16156 | 0;
        $24_1 = $16_1 + $24_1 | 0;
        $19_1 = (Math_imul($0_1, 28) + $7_1 | 0) + 8672 | 0;
        $8_1 = 0;
        $16_1 = $11_1 + 16256 | 0;
        while (1) {
         $0_1 = HEAPU8[$8_1 + $19_1 | 0];
         if ($0_1) {
          block17 : {
           if ($1_1 & 8) {
            $10($16_1, $15_1, $0_1);
            break block17;
           }
           $12_1 = HEAPU8[($11_1 + 16384 | 0) + $8_1 | 0];
           if (!$12_1) {
            $3($16_1, $0_1);
            $3($15_1, $0_1);
            break block17;
           }
           $27 = ($1_1 | 0) >= 0 ? -1 : -1 << $12_1 ^ -1;
           $5_1 = $15_1;
           $4_1 = $16_1;
           $7_1 = $0_1;
           while (1) {
            $20_1 = $5($11_1, $12_1);
            HEAP8[$4_1 | 0] = $20_1;
            HEAP8[$5_1 | 0] = ($20_1 | 0) == ($27 | 0) ? 255 : $20_1;
            $5_1 = $5_1 + 1 | 0;
            $4_1 = $4_1 + 1 | 0;
            $7_1 = $7_1 - 1 | 0;
            if ($7_1) {
             continue
            }
            break;
           };
          }
          $1_1 = $1_1 << 1;
          $16_1 = $0_1 + $16_1 | 0;
          $15_1 = $0_1 + $15_1 | 0;
          $8_1 = $8_1 + 1 | 0;
          if (($8_1 | 0) != 4) {
           continue
          }
         }
         break;
        };
        HEAP8[$16_1 + 2 | 0] = 0;
        HEAP8[$16_1 | 0] = 0;
        HEAP8[$16_1 + 1 | 0] = 0;
        $0_1 = HEAPU8[$26 | 0];
        block18 : {
         if ($0_1) {
          $1_1 = 2 - $9_1 | 0;
          $5_1 = HEAPU8[$21_1 + 21 | 0] << $1_1;
          $7_1 = HEAPU8[$21_1 + 23 | 0] << $1_1;
          $12_1 = HEAPU8[$21_1 + 22 | 0] << $1_1;
          $15_1 = HEAPU8[$10_1 | 0] + ($11_1 + 16256 | 0) | 0;
          $4_1 = 0;
          while (1) {
           $1_1 = $4_1 + $15_1 | 0;
           HEAP8[$1_1 | 0] = $5_1 + HEAPU8[$1_1 | 0];
           $16_1 = $1_1 + 1 | 0;
           HEAP8[$16_1 | 0] = $12_1 + HEAPU8[$16_1 | 0];
           $1_1 = $1_1 + 2 | 0;
           HEAP8[$1_1 | 0] = $7_1 + HEAPU8[$1_1 | 0];
           $4_1 = $4_1 + 3 | 0;
           if ($0_1 >>> 0 > $4_1 >>> 0) {
            continue
           }
           break;
          };
          break block18;
         }
         if (!HEAPU8[$21_1 + 24 | 0]) {
          break block18
         }
         $5_1 = 0;
         while (1) {
          $1_1 = $5_1 + $57 | 0;
          HEAP8[$1_1 | 0] = HEAPU8[$1_1 | 0] + HEAPU8[$5_1 + 8808 | 0];
          $5_1 = $5_1 + 1 | 0;
          if (($5_1 | 0) != 10) {
           continue
          }
          break;
         };
        }
        $5_1 = ((((HEAPU8[7195] & 224) == 96) << 1) - HEAPU8[$21_1 + 10 | 0] | 0) + 258 | 0;
        $13_1 = Math_fround(2048.0);
        while (1) {
         $1_1 = ($5_1 | 0) >= 120 ? 120 : $5_1;
         $13_1 = Math_fround($13_1 * Math_fround(HEAPF32[(($1_1 & 3) << 2) + 8832 >> 2] * Math_fround(1073741824 >>> ($1_1 >> 2) | 0)));
         $5_1 = $5_1 - $1_1 | 0;
         if (($5_1 | 0) > 0) {
          continue
         }
         break;
        };
        $1_1 = HEAPU8[$10_1 | 0];
        if (($1_1 | 0) != (0 - $0_1 | 0)) {
         $4_1 = $9_1 + 1 | 0;
         $1_1 = $0_1 + $1_1 | 0;
         $9_1 = 0;
         while (1) {
          $5_1 = HEAPU8[($11_1 + 16256 | 0) + $9_1 | 0] << $4_1;
          $6 = $13_1;
          while (1) {
           $0_1 = ($5_1 | 0) >= 120 ? 120 : $5_1;
           $6 = Math_fround($6 * Math_fround(HEAPF32[(($0_1 & 3) << 2) + 8832 >> 2] * Math_fround(1073741824 >>> ($0_1 >> 2) | 0)));
           $5_1 = $5_1 - $0_1 | 0;
           if (($5_1 | 0) > 0) {
            continue
           }
           break;
          };
          HEAPF32[(($9_1 << 2) + $11_1 | 0) + 7548 >> 2] = $6;
          $9_1 = $9_1 + 1 | 0;
          if ($1_1 >>> 0 > $9_1 >>> 0) {
           continue
          }
          break;
         };
        }
        $43 = HEAP32[$11_1 >> 2];
        $4_1 = HEAP32[$11_1 + 4 >> 2];
        $0_1 = $43 + (($4_1 | 0) / 8 | 0) | 0;
        $1_1 = HEAPU8[$0_1 | 0] | HEAPU8[$0_1 + 1 | 0] << 8 | (HEAPU8[$0_1 + 2 | 0] << 16 | HEAPU8[$0_1 + 3 | 0] << 24);
        $5_1 = ($1_1 << 24 | $1_1 << 8 & 16711680 | ($1_1 >>> 8 & 65280 | $1_1 >>> 24)) << ($4_1 & 7);
        $7_1 = $4_1 | -8;
        $1_1 = $0_1 + 4 | 0;
        $19_1 = (Math_imul($29, 2304) + $11_1 | 0) + 2940 | 0;
        $16_1 = HEAP32[$21_1 >> 2];
        block19 : {
         $12_1 = HEAPU16[$21_1 + 6 >> 1];
         if (!$12_1) {
          $6 = Math_fround(0.0);
          $12_1 = 0;
          $0_1 = $32;
          break block19;
         }
         $4_1 = 0;
         $0_1 = $32;
         while (1) {
          $26 = $4_1 + 1 | 0;
          $10_1 = $4_1 + $21_1 | 0;
          $4_1 = HEAPU8[$10_1 + 15 | 0];
          $37 = (HEAP16[($4_1 << 1) + 13232 >> 1] << 1) + 8848 | 0;
          $20_1 = HEAPU8[$10_1 + 18 | 0];
          block22 : {
           if (($4_1 & 240) == 16) {
            $34 = HEAPU8[$4_1 + 13296 | 0];
            $61 = 32 - $34 | 0;
            while (1) {
             $40 = HEAPU8[$16_1 | 0] >>> 1 | 0;
             $27 = ($12_1 | 0) > ($40 | 0) ? $40 : $12_1;
             $6 = HEAPF32[$0_1 >> 2];
             while (1) {
              $15_1 = HEAP16[$37 + ($5_1 >>> 26 & 62) >> 1];
              if (($15_1 | 0) < 0) {
               $4_1 = 5;
               while (1) {
                $7_1 = $4_1 + $7_1 | 0;
                $5_1 = $5_1 << $4_1;
                $4_1 = $15_1 & 7;
                $15_1 = HEAP16[$37 + (($5_1 >>> 32 - $4_1 | 0) - ($15_1 >> 3) << 1) >> 1];
                if (($15_1 | 0) < 0) {
                 continue
                }
                break;
               };
              }
              $4_1 = $15_1 >> 8;
              $7_1 = $4_1 + $7_1 | 0;
              $5_1 = $5_1 << $4_1;
              $8_1 = 0;
              while (1) {
               $10_1 = $15_1 & 15;
               block21 : {
                if (($10_1 | 0) == 15) {
                 $9_1 = $5_1 << $34;
                 $35 = $5_1 >>> $61 | 0;
                 $10_1 = $35 + 15 | 0;
                 $7_1 = $7_1 + $34 | 0;
                 if (($7_1 | 0) >= 0) {
                  $62 = $7_1 >>> 3 | 0;
                  $5_1 = $7_1;
                  $4_1 = $1_1;
                  while (1) {
                   $9_1 = HEAPU8[$4_1 | 0] << $5_1 | $9_1;
                   $4_1 = $4_1 + 1 | 0;
                   $5_1 = $5_1 - 8 | 0;
                   if (($5_1 | 0) >= 0) {
                    continue
                   }
                   break;
                  };
                  $7_1 = ($7_1 - ($7_1 & -8) | 0) - 8 | 0;
                  $1_1 = ($1_1 + $62 | 0) + 1 | 0;
                 }
                 if (($10_1 | 0) <= 128) {
                  $13_1 = HEAPF32[($35 << 2) + 13452 >> 2]
                 } else {
                  $35 = ($10_1 | 0) < 1024;
                  $4_1 = $35 ? $10_1 << 3 : $10_1;
                  $5_1 = $4_1 << 1 & 64;
                  $13_1 = Math_fround(Math_fround(($4_1 & 63) - $5_1 | 0) / Math_fround($5_1 + ($4_1 & -64) | 0));
                  $13_1 = Math_fround(($35 ? Math_fround(16.0) : Math_fround(256.0)) * Math_fround(Math_fround(Math_fround($13_1 * Math_fround(Math_fround($13_1 * Math_fround(.2222222238779068)) + Math_fround(1.3333333730697632))) + Math_fround(1.0)) * HEAPF32[($4_1 + $5_1 >> 6 << 2) + 13392 >> 2]));
                 }
                 $13_1 = Math_fround(Math_fround($6 * $13_1) * (($9_1 | 0) < 0 ? Math_fround(-1.0) : Math_fround(1.0)));
                 break block21;
                }
                $9_1 = $5_1;
                $13_1 = Math_fround($6 * HEAPF32[(($10_1 | 16) - ($5_1 >>> 27 & 16) << 2) + 13328 >> 2]);
               }
               HEAPF32[$19_1 >> 2] = $13_1;
               $15_1 = $15_1 >> 4;
               $19_1 = $19_1 + 4 | 0;
               $4_1 = ($10_1 | 0) != 0;
               $7_1 = $4_1 + $7_1 | 0;
               $5_1 = $9_1 << $4_1;
               $8_1 = $8_1 + 1 | 0;
               if (($8_1 | 0) != 2) {
                continue
               }
               break;
              };
              if (($7_1 | 0) >= 0) {
               $10_1 = $7_1 >>> 3 | 0;
               $4_1 = $7_1;
               $9_1 = $1_1;
               while (1) {
                $5_1 = HEAPU8[$9_1 | 0] << $4_1 | $5_1;
                $9_1 = $9_1 + 1 | 0;
                $4_1 = $4_1 - 8 | 0;
                if (($4_1 | 0) >= 0) {
                 continue
                }
                break;
               };
               $7_1 = ($7_1 - ($7_1 & -8) | 0) - 8 | 0;
               $1_1 = ($1_1 + $10_1 | 0) + 1 | 0;
              }
              $27 = $27 - 1 | 0;
              if ($27) {
               continue
              }
              break;
             };
             $0_1 = $0_1 + 4 | 0;
             $16_1 = $16_1 + 1 | 0;
             $12_1 = $12_1 - $40 | 0;
             if (($12_1 | 0) <= 0) {
              break block19
             }
             $4_1 = ($20_1 | 0) > 0;
             $20_1 = $20_1 - 1 | 0;
             if ($4_1) {
              continue
             }
             break;
            };
            break block22;
           }
           while (1) {
            $27 = HEAPU8[$16_1 | 0] >>> 1 | 0;
            $8_1 = ($12_1 | 0) > ($27 | 0) ? $27 : $12_1;
            $6 = HEAPF32[$0_1 >> 2];
            while (1) {
             $15_1 = $19_1;
             $4_1 = HEAP16[$37 + ($5_1 >>> 26 & 62) >> 1];
             if (($4_1 | 0) < 0) {
              $9_1 = 5;
              while (1) {
               $5_1 = $5_1 << $9_1;
               $7_1 = $7_1 + $9_1 | 0;
               $10_1 = $4_1 & 7;
               $9_1 = $10_1;
               $4_1 = HEAP16[$37 + (($5_1 >>> 32 - $10_1 | 0) - ($4_1 >> 3) << 1) >> 1];
               if (($4_1 | 0) < 0) {
                continue
               }
               break;
              };
             }
             $10_1 = $4_1 >> 8;
             $7_1 = $10_1 + $7_1 | 0;
             $5_1 = $5_1 << $10_1;
             $9_1 = 0;
             while (1) {
              $10_1 = $4_1 & 15;
              HEAPF32[$9_1 + $15_1 >> 2] = $6 * HEAPF32[(($10_1 | 16) - ($5_1 >>> 27 & 16) << 2) + 13328 >> 2];
              $4_1 = $4_1 >> 4;
              $10_1 = ($10_1 | 0) != 0;
              $7_1 = $10_1 + $7_1 | 0;
              $5_1 = $5_1 << $10_1;
              $9_1 = $9_1 + 4 | 0;
              if (($9_1 | 0) != 8) {
               continue
              }
              break;
             };
             $19_1 = $9_1 + $15_1 | 0;
             if (($7_1 | 0) >= 0) {
              $34 = $7_1 >>> 3 | 0;
              $4_1 = $7_1;
              $10_1 = $1_1;
              while (1) {
               $5_1 = HEAPU8[$10_1 | 0] << $4_1 | $5_1;
               $10_1 = $10_1 + 1 | 0;
               $4_1 = $4_1 - 8 | 0;
               if (($4_1 | 0) >= 0) {
                continue
               }
               break;
              };
              $7_1 = ($7_1 - ($7_1 & -8) | 0) - 8 | 0;
              $1_1 = ($1_1 + $34 | 0) + 1 | 0;
             }
             $8_1 = $8_1 - 1 | 0;
             if ($8_1) {
              continue
             }
             break;
            };
            $0_1 = $0_1 + 4 | 0;
            $16_1 = $16_1 + 1 | 0;
            $12_1 = $12_1 - $27 | 0;
            if (($12_1 | 0) <= 0) {
             break block19
            }
            $4_1 = ($20_1 | 0) > 0;
            $20_1 = $20_1 - 1 | 0;
            if ($4_1) {
             continue
            }
            break;
           };
           $19_1 = $9_1 + $15_1 | 0;
          }
          $4_1 = $26;
          continue;
         };
        }
        $15_1 = HEAPU8[$21_1 + 26 | 0] ? 13216 : 13184;
        $10_1 = 1 - $12_1 | 0;
        while (1) {
         block23 : {
          $4_1 = HEAPU8[$15_1 + ($5_1 >>> 28 | 0) | 0];
          if (!($4_1 & 8)) {
           $4_1 = HEAPU8[$15_1 + (($5_1 << 4 >>> 32 - ($4_1 & 3)) + ($4_1 >>> 3) | 0) | 0]
          }
          $12_1 = $4_1 & 7;
          $7_1 = $12_1 + $7_1 | 0;
          if ((($7_1 + ($1_1 - $43 << 3) | 0) - 24 | 0) > ($24_1 | 0)) {
           break block23
          }
          $9_1 = $10_1 - 1 | 0;
          if (!$9_1) {
           $9_1 = HEAPU8[$16_1 | 0] >>> 1 | 0;
           if (!$9_1) {
            break block23
           }
           $16_1 = $16_1 + 1 | 0;
           $6 = HEAPF32[$0_1 >> 2];
           $0_1 = $0_1 + 4 | 0;
          }
          $5_1 = $5_1 << $12_1;
          if ($4_1 & 128) {
           HEAPF32[$19_1 >> 2] = ($5_1 | 0) < 0 ? Math_fround(-$6) : $6;
           $7_1 = $7_1 + 1 | 0;
           $5_1 = $5_1 << 1;
          }
          if ($4_1 & 64) {
           HEAPF32[$19_1 + 4 >> 2] = ($5_1 | 0) < 0 ? Math_fround(-$6) : $6;
           $7_1 = $7_1 + 1 | 0;
           $5_1 = $5_1 << 1;
          }
          $10_1 = $9_1 - 1 | 0;
          if (!$10_1) {
           $10_1 = HEAPU8[$16_1 | 0] >>> 1 | 0;
           if (!$10_1) {
            break block23
           }
           $16_1 = $16_1 + 1 | 0;
           $6 = HEAPF32[$0_1 >> 2];
           $0_1 = $0_1 + 4 | 0;
          }
          if ($4_1 & 32) {
           HEAPF32[$19_1 + 8 >> 2] = ($5_1 | 0) < 0 ? Math_fround(-$6) : $6;
           $7_1 = $7_1 + 1 | 0;
           $5_1 = $5_1 << 1;
          }
          if ($4_1 & 16) {
           HEAPF32[$19_1 + 12 >> 2] = ($5_1 | 0) < 0 ? Math_fround(-$6) : $6;
           $7_1 = $7_1 + 1 | 0;
           $5_1 = $5_1 << 1;
          }
          if (($7_1 | 0) >= 0) {
           $12_1 = $7_1 >>> 3 | 0;
           $4_1 = $7_1;
           $9_1 = $1_1;
           while (1) {
            $5_1 = HEAPU8[$9_1 | 0] << $4_1 | $5_1;
            $9_1 = $9_1 + 1 | 0;
            $4_1 = $4_1 - 8 | 0;
            if (($4_1 | 0) >= 0) {
             continue
            }
            break;
           };
           $7_1 = ($7_1 - ($7_1 & -8) | 0) - 8 | 0;
           $1_1 = ($1_1 + $12_1 | 0) + 1 | 0;
          }
          $19_1 = $19_1 + 16 | 0;
          continue;
         }
         break;
        };
        HEAP32[$11_1 + 4 >> 2] = $24_1;
        $29 = $29 + 1 | 0;
        if (($31 | 0) != ($29 | 0)) {
         continue
        }
        break;
       };
      }
      $8_1 = HEAPU8[7195];
      block29 : {
       if ($8_1 & 16) {
        HEAP32[$11_1 + 16264 >> 2] = -1;
        HEAP32[$11_1 + 16256 >> 2] = -1;
        HEAP32[$11_1 + 16260 >> 2] = -1;
        $9_1 = HEAPU8[$39 + 2842 | 0];
        $12_1 = HEAPU8[$39 + 2841 | 0];
        $1_1 = $9_1 + $12_1 | 0;
        if ($1_1) {
         $15_1 = HEAP32[$14_1 >> 2];
         $7_1 = 0;
         $10_1 = $60;
         while (1) {
          $0_1 = HEAPU8[$7_1 + $15_1 | 0];
          if ($0_1) {
           $4_1 = 0;
           $5_1 = $10_1;
           block27 : {
            while (1) {
             block26 : {
              if (HEAPF32[$5_1 >> 2] != Math_fround(0.0)) {
               break block26
              }
              if (HEAPF32[$5_1 + 4 >> 2] != Math_fround(0.0)) {
               break block26
              }
              $5_1 = $5_1 + 8 | 0;
              $4_1 = $4_1 + 2 | 0;
              if ($0_1 >>> 0 > $4_1 >>> 0) {
               continue
              }
              break block27;
             }
             break;
            };
            HEAP32[($11_1 + 16256 | 0) + (($7_1 >>> 0) % 3 << 2) >> 2] = $7_1;
           }
          } else {
           $0_1 = 0
          }
          $10_1 = ($0_1 << 2) + $10_1 | 0;
          $7_1 = $7_1 + 1 | 0;
          if (($1_1 | 0) != ($7_1 | 0)) {
           continue
          }
          break;
         };
        }
        if ($12_1) {
         $0_1 = HEAP32[$11_1 + 16264 >> 2];
         $4_1 = HEAP32[$11_1 + 16260 >> 2];
         $5_1 = HEAP32[$11_1 + 16256 >> 2];
         $4_1 = ($4_1 | 0) > ($5_1 | 0) ? $4_1 : $5_1;
         $0_1 = ($0_1 | 0) > ($4_1 | 0) ? $0_1 : $4_1;
         HEAP32[$11_1 + 16264 >> 2] = $0_1;
         HEAP32[$11_1 + 16260 >> 2] = $0_1;
         HEAP32[$11_1 + 16256 >> 2] = $0_1;
        }
        $0_1 = $9_1 ? 3 : 1;
        $5_1 = 0 - $0_1 | 0;
        $4_1 = 0 - ($0_1 << 1) | 0;
        $0_1 = $1_1 + $11_1 | 0;
        $9_1 = $11_1 + 16256 | 0;
        while (1) {
         $10_1 = ($0_1 + $5_1 | 0) + 16195 | 0;
         if (HEAP32[$9_1 >> 2] >= ($1_1 + $4_1 | 0)) {
          $7_1 = HEAPU8[7193] << 28 >> 31 & 3
         } else {
          $7_1 = HEAPU8[($0_1 + $4_1 | 0) + 16195 | 0]
         }
         HEAP8[$10_1 | 0] = $7_1;
         $9_1 = $9_1 + 4 | 0;
         $4_1 = $4_1 + 1 | 0;
         $7_1 = $5_1;
         $5_1 = $5_1 + 1 | 0;
         if ($7_1 >>> 0 <= $5_1 >>> 0) {
          continue
         }
         break;
        };
        $1_1 = HEAP32[$14_1 >> 2];
        $9_1 = HEAPU8[$1_1 | 0];
        if (!$9_1) {
         break block29
        }
        $16_1 = HEAPU8[7193] & 8 ? 7 : 64;
        $20_1 = HEAP16[$14_1 + 36 >> 1] & 1;
        $7_1 = 0;
        $15_1 = $1_1;
        $10_1 = $25;
        while (1) {
         $4_1 = $8_1 & 32;
         block32 : {
          block30 : {
           if (HEAP32[($11_1 + 16256 | 0) + (($7_1 >>> 0) % 3 << 2) >> 2] >= ($7_1 | 0)) {
            break block30
           }
           $0_1 = HEAPU8[($7_1 + $11_1 | 0) + 16195 | 0];
           if ($0_1 >>> 0 >= $16_1 >>> 0) {
            break block30
           }
           block31 : {
            if (HEAPU8[7193] & 8) {
             $0_1 = $0_1 << 3;
             $6 = HEAPF32[$0_1 + 13920 >> 2];
             $13_1 = HEAPF32[($0_1 | 4) + 13920 >> 2];
             break block31;
            }
            $5_1 = $0_1 + 1 >>> 1 << $20_1;
            $6 = Math_fround(1.0);
            while (1) {
             $12_1 = ($5_1 | 0) >= 120 ? 120 : $5_1;
             $6 = Math_fround($6 * Math_fround(HEAPF32[(($12_1 & 3) << 2) + 8832 >> 2] * Math_fround(1073741824 >>> ($12_1 >> 2) | 0)));
             $5_1 = $5_1 - $12_1 | 0;
             if (($5_1 | 0) > 0) {
              continue
             }
             break;
            };
            if (!($9_1 & 255)) {
             break block32
            }
            $0_1 = $0_1 & 1;
            $13_1 = $0_1 ? Math_fround(1.0) : $6;
            $6 = $0_1 ? $6 : Math_fround(1.0);
           }
           $17_1 = $4_1 ? Math_fround(1.4142135381698608) : Math_fround(1.0);
           $13_1 = Math_fround($17_1 * $13_1);
           $6 = Math_fround($17_1 * $6);
           $4_1 = $9_1 & 255;
           $5_1 = $10_1;
           while (1) {
            $17_1 = HEAPF32[$5_1 >> 2];
            HEAPF32[$5_1 + 2304 >> 2] = $13_1 * $17_1;
            HEAPF32[$5_1 >> 2] = $6 * $17_1;
            $5_1 = $5_1 + 4 | 0;
            $4_1 = $4_1 - 1 | 0;
            if ($4_1) {
             continue
            }
            break;
           };
           break block32;
          }
          if (!$4_1) {
           break block32
          }
          $4_1 = $9_1 & 255;
          $5_1 = $10_1;
          while (1) {
           $0_1 = $5_1 + 2304 | 0;
           $6 = HEAPF32[$0_1 >> 2];
           $13_1 = HEAPF32[$5_1 >> 2];
           HEAPF32[$0_1 >> 2] = $13_1 - $6;
           HEAPF32[$5_1 >> 2] = $13_1 + $6;
           $5_1 = $5_1 + 4 | 0;
           $4_1 = $4_1 - 1 | 0;
           if ($4_1) {
            continue
           }
           break;
          };
         }
         $7_1 = $7_1 + 1 | 0;
         $0_1 = $1_1 + $7_1 | 0;
         $9_1 = HEAPU8[$0_1 | 0];
         if (!$9_1) {
          break block29
         }
         $10_1 = (HEAPU8[$15_1 | 0] << 2) + $10_1 | 0;
         $8_1 = HEAPU8[7195];
         $15_1 = $0_1;
         continue;
        };
       }
       if (($8_1 & 224) != 96) {
        break block29
       }
       $5_1 = 0;
       while (1) {
        $0_1 = $5_1 + $11_1 | 0;
        $1_1 = $0_1 + 5244 | 0;
        $0_1 = $0_1 + 2940 | 0;
        $6 = HEAPF32[$0_1 >> 2];
        $13_1 = HEAPF32[$1_1 >> 2];
        HEAPF32[$1_1 >> 2] = $6 - $13_1;
        HEAPF32[$0_1 >> 2] = $6 + $13_1;
        $5_1 = $5_1 + 4 | 0;
        if (($5_1 | 0) != 2304) {
         continue
        }
        break;
       };
      }
      if (!$42) {
       $1_1 = 0;
       $16_1 = $56;
       while (1) {
        $0_1 = HEAPU8[7193];
        $12_1 = (HEAPU8[$14_1 + 12 | 0] != 0) << 1 << ((Math_imul(($0_1 >>> 3 & 1) + ($0_1 >>> 4 & 1) | 0, 3) + (HEAPU8[7194] >>> 2 & 3) | 0) == 2);
        block35 : {
         block33 : {
          if (!HEAPU8[$14_1 + 14 | 0]) {
           $10_1 = (Math_imul($1_1, 2304) + $11_1 | 0) + 2940 | 0;
           $19_1 = 31;
           break block33;
          }
          $10_1 = Math_imul($1_1, 2304) + $11_1 | 0;
          $0_1 = ($10_1 + Math_imul($12_1, 72) | 0) + 2940 | 0;
          $19_1 = $12_1 - 1 | 0;
          $15_1 = HEAP32[$14_1 >> 2] + HEAPU8[$14_1 + 13 | 0] | 0;
          $9_1 = HEAPU8[$15_1 | 0];
          block34 : {
           if (!$9_1) {
            $4_1 = $28;
            break block34;
           }
           $4_1 = $28;
           $5_1 = $0_1;
           while (1) {
            $9_1 = $9_1 & 255;
            $20_1 = $9_1 << 2;
            $7_1 = $9_1 << 3;
            while (1) {
             HEAP32[$4_1 >> 2] = HEAP32[$5_1 >> 2];
             HEAP32[$4_1 + 4 >> 2] = HEAP32[$5_1 + $20_1 >> 2];
             HEAP32[$4_1 + 8 >> 2] = HEAP32[$5_1 + $7_1 >> 2];
             $4_1 = $4_1 + 12 | 0;
             $5_1 = $5_1 + 4 | 0;
             $9_1 = $9_1 - 1 | 0;
             if ($9_1) {
              continue
             }
             break;
            };
            $5_1 = $5_1 + $7_1 | 0;
            $9_1 = HEAPU8[$15_1 + 3 | 0];
            $15_1 = $15_1 + 3 | 0;
            if ($9_1) {
             continue
            }
            break;
           };
          }
          $10($0_1, $28, $4_1 - $28 | 0);
          $10_1 = $10_1 + 2940 | 0;
          if (($19_1 | 0) <= 0) {
           break block35
          }
         }
         $15_1 = $10_1 + 68 | 0;
         $7_1 = $10_1;
         while (1) {
          $5_1 = 0;
          $4_1 = $15_1;
          while (1) {
           $0_1 = ($5_1 + $7_1 | 0) + 72 | 0;
           $6 = HEAPF32[$0_1 >> 2];
           $13_1 = HEAPF32[$5_1 + 13984 >> 2];
           $17_1 = HEAPF32[$4_1 >> 2];
           $18_1 = HEAPF32[$5_1 + 14016 >> 2];
           HEAPF32[$0_1 >> 2] = Math_fround($6 * $13_1) - Math_fround($17_1 * $18_1);
           HEAPF32[$4_1 >> 2] = Math_fround($17_1 * $13_1) + Math_fround($6 * $18_1);
           $4_1 = $4_1 - 4 | 0;
           $5_1 = $5_1 + 4 | 0;
           if (($5_1 | 0) != 32) {
            continue
           }
           break;
          };
          $15_1 = $15_1 + 72 | 0;
          $7_1 = $7_1 + 72 | 0;
          $19_1 = $19_1 - 1 | 0;
          if (($19_1 | 0) > 0) {
           continue
          }
          break;
         };
        }
        $5_1 = Math_imul($1_1, 1152) + 1040 | 0;
        $0_1 = HEAPU8[$14_1 + 11 | 0];
        if ($12_1) {
         $7($10_1, $5_1, 14048, $12_1);
         $10_1 = ((Math_imul($1_1, 2304) + $11_1 | 0) + Math_imul($12_1, 72) | 0) + 2940 | 0;
         $5_1 = Math_imul($12_1, 36) + $5_1 | 0;
        }
        block36 : {
         if (($0_1 | 0) == 2) {
          $9_1 = 32 - $12_1 | 0;
          if (!$9_1) {
           break block36
          }
          while (1) {
           $0_1 = $11_1 + 16256 | 0;
           $10($0_1, $10_1, 72);
           $4_1 = $5_1 + 16 | 0;
           $7_1 = HEAP32[$4_1 + 4 >> 2];
           $12_1 = $10_1 + 16 | 0;
           HEAP32[$12_1 >> 2] = HEAP32[$4_1 >> 2];
           HEAP32[$12_1 + 4 >> 2] = $7_1;
           $4_1 = $5_1 + 8 | 0;
           $7_1 = HEAP32[$4_1 + 4 >> 2];
           $12_1 = $10_1 + 8 | 0;
           HEAP32[$12_1 >> 2] = HEAP32[$4_1 >> 2];
           HEAP32[$12_1 + 4 >> 2] = $7_1;
           $4_1 = HEAP32[$5_1 + 4 >> 2];
           HEAP32[$10_1 >> 2] = HEAP32[$5_1 >> 2];
           HEAP32[$10_1 + 4 >> 2] = $4_1;
           $4_1 = $0_1;
           $0_1 = $5_1 + 24 | 0;
           $8($4_1, $10_1 + 24 | 0, $0_1);
           $8($41, $10_1 + 48 | 0, $0_1);
           $8($59, $5_1, $0_1);
           $5_1 = $5_1 + 36 | 0;
           $10_1 = $10_1 + 72 | 0;
           $9_1 = $9_1 - 1 | 0;
           if (($9_1 | 0) > 0) {
            continue
           }
           break;
          };
          break block36;
         }
         $7($10_1, $5_1, Math_imul(($0_1 | 0) == 3, 72) + 14048 | 0, 32 - $12_1 | 0);
        }
        $7_1 = 0;
        $9_1 = $16_1;
        while (1) {
         $4_1 = 1;
         $5_1 = $9_1;
         while (1) {
          HEAPF32[$5_1 >> 2] = -HEAPF32[$5_1 >> 2];
          $5_1 = $5_1 + 8 | 0;
          $4_1 = $4_1 + 2 | 0;
          if ($4_1 >>> 0 < 18) {
           continue
          }
          break;
         };
         $9_1 = $9_1 + 144 | 0;
         $7_1 = $7_1 + 2 | 0;
         if ($7_1 >>> 0 < 32) {
          continue
         }
         break;
        };
        $16_1 = $16_1 + 2304 | 0;
        $14_1 = $14_1 + 28 | 0;
        $1_1 = $1_1 + 1 | 0;
        if (($31 | 0) != ($1_1 | 0)) {
         continue
        }
        break;
       };
      }
      $26 = HEAP32[$3_1 + 4 >> 2];
      if (($26 | 0) > 0) {
       $27 = 0;
       $0_1 = $25;
       $16_1 = $55;
       while (1) {
        $25 = (Math_imul($27, 2304) + $11_1 | 0) + 2940 | 0;
        $15_1 = $0_1;
        $12_1 = $16_1;
        $20_1 = 0;
        while (1) {
         $10_1 = $25 + ($20_1 << 2) | 0;
         $4_1 = 0;
         $5_1 = $11_1 + 16256 | 0;
         $9_1 = $15_1;
         $7_1 = $12_1;
         while (1) {
          $6 = HEAPF32[$7_1 >> 2];
          $13_1 = HEAPF32[$9_1 + 1152 >> 2];
          $17_1 = Math_fround($6 + $13_1);
          $18_1 = HEAPF32[$9_1 >> 2];
          $22_1 = HEAPF32[$7_1 + 1152 >> 2];
          $36 = Math_fround($18_1 + $22_1);
          HEAPF32[$5_1 >> 2] = $17_1 + $36;
          $6 = Math_fround(Math_fround($6 - $13_1) * HEAPF32[$4_1 + 14304 >> 2]);
          $13_1 = Math_fround(Math_fround($18_1 - $22_1) * HEAPF32[$4_1 + 14308 >> 2]);
          HEAPF32[$5_1 - -64 >> 2] = $6 + $13_1;
          $18_1 = Math_fround($36 - $17_1);
          $17_1 = HEAPF32[$4_1 + 14312 >> 2];
          HEAPF32[$5_1 + 32 >> 2] = $18_1 * $17_1;
          HEAPF32[$5_1 + 96 >> 2] = Math_fround($13_1 - $6) * $17_1;
          $5_1 = $5_1 + 4 | 0;
          $9_1 = $9_1 + 72 | 0;
          $7_1 = $7_1 - 72 | 0;
          $4_1 = $4_1 + 12 | 0;
          if (($4_1 | 0) != 96) {
           continue
          }
          break;
         };
         $4_1 = 0;
         while (1) {
          $1_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
          $5_1 = $1_1 + 8 | 0;
          $6 = HEAPF32[$5_1 >> 2];
          $14_1 = $1_1;
          $7_1 = $1_1 + 20 | 0;
          $18_1 = HEAPF32[$7_1 >> 2];
          $17_1 = Math_fround($6 + $18_1);
          $9_1 = $1_1 + 4 | 0;
          $22_1 = HEAPF32[$9_1 >> 2];
          $19_1 = $1_1 + 24 | 0;
          $36 = HEAPF32[$19_1 >> 2];
          $44 = Math_fround($22_1 + $36);
          $13_1 = Math_fround($17_1 + $44);
          $8_1 = $1_1 + 12 | 0;
          $45 = HEAPF32[$8_1 >> 2];
          $21_1 = $1_1 + 16 | 0;
          $46 = HEAPF32[$21_1 >> 2];
          $47 = Math_fround($45 + $46);
          $48 = HEAPF32[$1_1 >> 2];
          $1_1 = $1_1 + 28 | 0;
          $49 = HEAPF32[$1_1 >> 2];
          $50 = Math_fround($48 + $49);
          $51 = Math_fround($47 + $50);
          HEAPF32[$14_1 >> 2] = $13_1 + $51;
          HEAPF32[$21_1 >> 2] = Math_fround($51 - $13_1) * Math_fround(.7071067690849304);
          $13_1 = Math_fround($50 - $47);
          $17_1 = Math_fround(Math_fround($13_1 + Math_fround($44 - $17_1)) * Math_fround(.7071067690849304));
          HEAPF32[$19_1 >> 2] = Math_fround($13_1 - $17_1) * Math_fround(1.3065630197525024);
          HEAPF32[$5_1 >> 2] = Math_fround($13_1 + $17_1) * Math_fround(.5411961078643799);
          $13_1 = Math_fround($48 - $49);
          $17_1 = Math_fround($6 - $18_1);
          $18_1 = Math_fround($22_1 - $36);
          $22_1 = Math_fround(Math_fround($17_1 + $18_1) * Math_fround(.7071067690849304));
          $6 = Math_fround($13_1 + $22_1);
          $18_1 = Math_fround($18_1 + $13_1);
          $17_1 = Math_fround(Math_fround(Math_fround($45 - $46) + $17_1) - Math_fround($18_1 * Math_fround(.1989123672246933)));
          $18_1 = Math_fround($18_1 + Math_fround($17_1 * Math_fround(.3826834261417389)));
          HEAPF32[$1_1 >> 2] = Math_fround($6 - $18_1) * Math_fround(2.562915563583374);
          HEAPF32[$9_1 >> 2] = Math_fround($6 + $18_1) * Math_fround(.509795606136322);
          $6 = Math_fround($13_1 - $22_1);
          $13_1 = Math_fround($17_1 - Math_fround($18_1 * Math_fround(.1989123672246933)));
          HEAPF32[$7_1 >> 2] = Math_fround($6 + $13_1) * Math_fround(.8999761939048767);
          HEAPF32[$8_1 >> 2] = Math_fround($6 - $13_1) * Math_fround(.601344883441925);
          $4_1 = $4_1 + 32 | 0;
          if (($4_1 | 0) != 128) {
           continue
          }
          break;
         };
         $9_1 = 0;
         while (1) {
          $1_1 = $10_1;
          $4_1 = ($11_1 + 16256 | 0) + $9_1 | 0;
          HEAP32[$1_1 >> 2] = HEAP32[$4_1 >> 2];
          $5_1 = $4_1 + 96 | 0;
          $7_1 = $4_1 + 100 | 0;
          HEAPF32[$1_1 + 72 >> 2] = Math_fround(HEAPF32[$4_1 - -64 >> 2] + HEAPF32[$5_1 >> 2]) + HEAPF32[$7_1 >> 2];
          HEAPF32[$1_1 + 144 >> 2] = HEAPF32[$4_1 + 32 >> 2] + HEAPF32[$4_1 + 36 >> 2];
          HEAPF32[$1_1 + 216 >> 2] = Math_fround(HEAPF32[$4_1 + 68 >> 2] + HEAPF32[$5_1 >> 2]) + HEAPF32[$7_1 >> 2];
          $10_1 = $1_1 + 288 | 0;
          $9_1 = $9_1 + 4 | 0;
          if (($9_1 | 0) != 28) {
           continue
          }
          break;
         };
         $4_1 = HEAP32[$11_1 + 16284 >> 2];
         $6 = HEAPF32[$11_1 + 16380 >> 2];
         HEAPF32[$1_1 + 360 >> 2] = HEAPF32[$11_1 + 16348 >> 2] + $6;
         HEAP32[$1_1 + 288 >> 2] = $4_1;
         HEAP32[$1_1 + 432 >> 2] = HEAP32[$11_1 + 16316 >> 2];
         HEAPF32[$1_1 + 504 >> 2] = $6;
         $15_1 = $15_1 + 4 | 0;
         $12_1 = $12_1 + 4 | 0;
         $20_1 = $20_1 + 1 | 0;
         if (($20_1 | 0) != 18) {
          continue
         }
         break;
        };
        $0_1 = $0_1 + 2304 | 0;
        $16_1 = $16_1 + 2304 | 0;
        $27 = $27 + 1 | 0;
        if (($26 | 0) != ($27 | 0)) {
         continue
        }
        break;
       };
      }
      $10($28, 3344, 3840);
      $21_1 = $26 << 5;
      $29 = $26 - 1 | 0;
      $27 = Math_imul($29, 576);
      $16_1 = 0;
      $12_1 = $11_1;
      $20_1 = $52;
      while (1) {
       $0_1 = ($16_1 << 8) + $11_1 | 0;
       $4_1 = ($16_1 << 2) + $11_1 | 0;
       HEAP32[$0_1 + 11788 >> 2] = HEAP32[$4_1 + 4092 >> 2];
       $15_1 = $4_1 + 2940 | 0;
       $1_1 = $15_1 + ($27 << 2) | 0;
       HEAP32[$0_1 + 11792 >> 2] = HEAP32[$1_1 + 1152 >> 2];
       HEAP32[$0_1 + 11796 >> 2] = HEAP32[$15_1 >> 2];
       HEAP32[$0_1 + 11800 >> 2] = HEAP32[$1_1 >> 2];
       HEAP32[$0_1 + 12044 >> 2] = HEAP32[$4_1 + 4096 >> 2];
       HEAP32[$0_1 + 12048 >> 2] = HEAP32[$1_1 + 1156 >> 2];
       HEAP32[$0_1 + 12052 >> 2] = HEAP32[$4_1 + 2944 >> 2];
       HEAP32[$0_1 + 12056 >> 2] = HEAP32[$1_1 + 4 >> 2];
       $9_1 = (Math_imul($16_1, $21_1) << 1) + $2_1 | 0;
       $25 = $9_1 + ($29 << 1) | 0;
       $9($25, $26, $0_1 + 7952 | 0);
       $4_1 = $21_1 << 1;
       $9($4_1 + $25 | 0, $26, $0_1 + 8208 | 0);
       $9($9_1, $26, $0_1 + 7948 | 0);
       $9($4_1 + $9_1 | 0, $26, $0_1 + 8204 | 0);
       $19_1 = $0_1 + 11548 | 0;
       $31 = $0_1 + 7708 | 0;
       $10_1 = 14400;
       $4_1 = 14;
       $5_1 = $12_1;
       $7_1 = $20_1;
       while (1) {
        $0_1 = $4_1;
        $4_1 = $4_1 << 4;
        $8_1 = $4_1 + $19_1 | 0;
        $14_1 = Math_imul(31 - $0_1 | 0, 72);
        $24_1 = $14_1 + $15_1 | 0;
        $17_1 = HEAPF32[$24_1 >> 2];
        HEAP32[$8_1 >> 2] = HEAP32[$24_1 >> 2];
        HEAP32[$19_1 + ($4_1 | 4) >> 2] = HEAP32[$1_1 + $14_1 >> 2];
        $14_1 = $14_1 | 4;
        HEAP32[$19_1 + ($4_1 | 8) >> 2] = HEAP32[$14_1 + $15_1 >> 2];
        HEAP32[$19_1 + ($4_1 | 12) >> 2] = HEAP32[$1_1 + $14_1 >> 2];
        $14_1 = Math_imul($0_1, 72);
        $24_1 = $14_1 + 76 | 0;
        HEAP32[$8_1 + 256 >> 2] = HEAP32[$24_1 + $15_1 >> 2];
        HEAP32[$8_1 + 260 >> 2] = HEAP32[$1_1 + $24_1 >> 2];
        $14_1 = $14_1 + 72 | 0;
        HEAP32[$8_1 - 248 >> 2] = HEAP32[$14_1 + $15_1 >> 2];
        HEAP32[$8_1 - 244 >> 2] = HEAP32[$1_1 + $14_1 >> 2];
        $6 = HEAPF32[$10_1 + 4 >> 2];
        $13_1 = HEAPF32[$10_1 >> 2];
        $18_1 = HEAPF32[$4_1 + $31 >> 2];
        HEAPF32[$11_1 + 16384 >> 2] = Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1);
        HEAPF32[$11_1 + 16256 >> 2] = Math_fround($13_1 * $17_1) - Math_fround($6 * $18_1);
        $4_1 = 0;
        while (1) {
         $8_1 = $4_1 + $7_1 | 0;
         $17_1 = HEAPF32[$8_1 + 3840 >> 2];
         $18_1 = HEAPF32[$8_1 >> 2];
         HEAPF32[$4_1 + $41 >> 2] = Math_fround($13_1 * $17_1) - Math_fround($6 * $18_1);
         HEAPF32[$4_1 + $53 >> 2] = Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1);
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 12) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 12 >> 2];
        $13_1 = HEAPF32[$10_1 + 8 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 11516 >> 2];
         $18_1 = HEAPF32[$8_1 + 8188 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($6 * $18_1) - Math_fround($13_1 * $17_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 20 >> 2];
        $13_1 = HEAPF32[$10_1 + 16 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 11260 >> 2];
         $18_1 = HEAPF32[$8_1 + 8444 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($13_1 * $17_1) - Math_fround($6 * $18_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 28 >> 2];
        $13_1 = HEAPF32[$10_1 + 24 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 11004 >> 2];
         $18_1 = HEAPF32[$8_1 + 8700 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($6 * $18_1) - Math_fround($13_1 * $17_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 36 >> 2];
        $13_1 = HEAPF32[$10_1 + 32 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 10748 >> 2];
         $18_1 = HEAPF32[$8_1 + 8956 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($13_1 * $17_1) - Math_fround($6 * $18_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 44 >> 2];
        $13_1 = HEAPF32[$10_1 + 40 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 10492 >> 2];
         $18_1 = HEAPF32[$8_1 + 9212 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($6 * $18_1) - Math_fround($13_1 * $17_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 52 >> 2];
        $13_1 = HEAPF32[$10_1 + 48 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 10236 >> 2];
         $18_1 = HEAPF32[$8_1 + 9468 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($13_1 * $17_1) - Math_fround($6 * $18_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $6 = HEAPF32[$10_1 + 60 >> 2];
        $13_1 = HEAPF32[$10_1 + 56 >> 2];
        $4_1 = 0;
        while (1) {
         $8_1 = ($11_1 + 16384 | 0) + $4_1 | 0;
         $14_1 = $8_1;
         $22_1 = HEAPF32[$8_1 >> 2];
         $8_1 = $4_1 + $5_1 | 0;
         $17_1 = HEAPF32[$8_1 + 9980 >> 2];
         $18_1 = HEAPF32[$8_1 + 9724 >> 2];
         HEAPF32[$14_1 >> 2] = $22_1 + Math_fround(Math_fround($6 * $17_1) + Math_fround($13_1 * $18_1));
         $8_1 = ($11_1 + 16256 | 0) + $4_1 | 0;
         HEAPF32[$8_1 >> 2] = Math_fround(Math_fround($6 * $18_1) - Math_fround($13_1 * $17_1)) + HEAPF32[$8_1 >> 2];
         $4_1 = $4_1 + 4 | 0;
         if (($4_1 | 0) != 16) {
          continue
         }
         break;
        };
        $4_1 = 32767;
        $8_1 = Math_imul($26, 15 - $0_1 | 0) << 1;
        $24_1 = $8_1 + $25 | 0;
        $6 = HEAPF32[$11_1 + 16260 >> 2];
        $14_1 = 32767;
        block37 : {
         if ($6 >= Math_fround(32766.5)) {
          break block37
         }
         $14_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block37
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block38 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $14_1 = ~~$6;
           break block38;
          }
          $14_1 = -2147483648;
         }
         $14_1 = ($14_1 >> 15) + $14_1 | 0;
        }
        HEAP16[$24_1 >> 1] = $14_1;
        $6 = HEAPF32[$11_1 + 16388 >> 2];
        block39 : {
         if ($6 >= Math_fround(32766.5)) {
          break block39
         }
         $4_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block39
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block40 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $4_1 = ~~$6;
           break block40;
          }
          $4_1 = -2147483648;
         }
         $4_1 = ($4_1 >> 15) + $4_1 | 0;
        }
        $14_1 = Math_imul($26, $0_1 + 17 | 0) << 1;
        HEAP16[$14_1 + $25 >> 1] = $4_1;
        $4_1 = 32767;
        $24_1 = $9_1 + $8_1 | 0;
        $6 = HEAPF32[$11_1 + 16256 >> 2];
        $8_1 = 32767;
        block41 : {
         if ($6 >= Math_fround(32766.5)) {
          break block41
         }
         $8_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block41
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block42 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $8_1 = ~~$6;
           break block42;
          }
          $8_1 = -2147483648;
         }
         $8_1 = ($8_1 >> 15) + $8_1 | 0;
        }
        HEAP16[$24_1 >> 1] = $8_1;
        $6 = HEAPF32[$11_1 + 16384 >> 2];
        block43 : {
         if ($6 >= Math_fround(32766.5)) {
          break block43
         }
         $4_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block43
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block44 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $4_1 = ~~$6;
           break block44;
          }
          $4_1 = -2147483648;
         }
         $4_1 = ($4_1 >> 15) + $4_1 | 0;
        }
        HEAP16[$9_1 + $14_1 >> 1] = $4_1;
        $4_1 = 32767;
        $8_1 = Math_imul($26, 47 - $0_1 | 0) << 1;
        $24_1 = $8_1 + $25 | 0;
        $6 = HEAPF32[$11_1 + 16268 >> 2];
        $14_1 = 32767;
        block45 : {
         if ($6 >= Math_fround(32766.5)) {
          break block45
         }
         $14_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block45
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block46 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $14_1 = ~~$6;
           break block46;
          }
          $14_1 = -2147483648;
         }
         $14_1 = ($14_1 >> 15) + $14_1 | 0;
        }
        HEAP16[$24_1 >> 1] = $14_1;
        $6 = HEAPF32[$11_1 + 16396 >> 2];
        block47 : {
         if ($6 >= Math_fround(32766.5)) {
          break block47
         }
         $4_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block47
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block48 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $4_1 = ~~$6;
           break block48;
          }
          $4_1 = -2147483648;
         }
         $4_1 = ($4_1 >> 15) + $4_1 | 0;
        }
        $14_1 = Math_imul($26, $0_1 + 49 | 0) << 1;
        HEAP16[$14_1 + $25 >> 1] = $4_1;
        $4_1 = 32767;
        $24_1 = $9_1 + $8_1 | 0;
        $6 = HEAPF32[$11_1 + 16264 >> 2];
        $8_1 = 32767;
        block49 : {
         if ($6 >= Math_fround(32766.5)) {
          break block49
         }
         $8_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block49
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block50 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $8_1 = ~~$6;
           break block50;
          }
          $8_1 = -2147483648;
         }
         $8_1 = ($8_1 >> 15) + $8_1 | 0;
        }
        HEAP16[$24_1 >> 1] = $8_1;
        $6 = HEAPF32[$11_1 + 16392 >> 2];
        block51 : {
         if ($6 >= Math_fround(32766.5)) {
          break block51
         }
         $4_1 = 32768;
         if ($6 <= Math_fround(-32767.5)) {
          break block51
         }
         $6 = Math_fround($6 + Math_fround(.5));
         block52 : {
          if (Math_fround(Math_abs($6)) < Math_fround(2147483648.0)) {
           $4_1 = ~~$6;
           break block52;
          }
          $4_1 = -2147483648;
         }
         $4_1 = ($4_1 >> 15) + $4_1 | 0;
        }
        $10_1 = $10_1 - -64 | 0;
        HEAP16[$9_1 + $14_1 >> 1] = $4_1;
        $5_1 = $5_1 - 16 | 0;
        $7_1 = $7_1 - 16 | 0;
        $4_1 = $0_1 - 1 | 0;
        if ($0_1) {
         continue
        }
        break;
       };
       $12_1 = $12_1 + 512 | 0;
       $20_1 = $20_1 + 512 | 0;
       $16_1 = $16_1 + 2 | 0;
       if ($16_1 >>> 0 < 18) {
        continue
       }
       break;
      };
      $10(3344, $58, 3840);
      $31 = HEAP32[$3_1 + 4 >> 2];
      $2_1 = Math_imul($31, 1152) + $2_1 | 0;
      $38 = $38 + 1 | 0;
      if ($38 >>> 0 < (HEAPU8[$23_1 + 1 | 0] & 8 ? 2 : 1) >>> 0) {
       continue
      }
      break;
     };
     $9_1 = HEAP32[$11_1 + 4 >> 2] + 7 >>> 3 | 0;
     $0_1 = HEAP32[$11_1 + 8 >> 2];
    }
    $3_1 = $0_1 >>> 3 | 0;
    $0_1 = $3_1 - $9_1 | 0;
    $1_1 = ($0_1 | 0) > 511;
    $2_1 = $1_1 ? 511 : $0_1;
    if (($0_1 | 0) > 0) {
     $10(7196, (($1_1 ? $3_1 - 511 | 0 : $9_1) + $11_1 | 0) + 12 | 0, $2_1)
    }
    HEAP32[1796] = $2_1;
    $0_1 = HEAPU8[7193];
    if (($0_1 & 6) != 6) {
     $0_1 = 1152 >>> (($0_1 & 14) == 2) | 0
    } else {
     $0_1 = 384
    }
    $5_1 = ($30 | 0) <= ($33 | 0) ? $0_1 : 0;
    break block10;
   }
   $5_1 = 0;
   HEAP8[7192] = 0;
  }
  global$0 = $11_1 + 16400 | 0;
  return $5_1;
 }

 function $1($0_1, $1_1) {
  var $2_1 = 0;
  block : {
   if (!$4($1_1)) {
    break block
   }
   if ((HEAPU8[$1_1 + 1 | 0] ^ HEAPU8[$0_1 + 1 | 0]) >>> 0 > 1) {
    break block
   }
   $1_1 = HEAPU8[$1_1 + 2 | 0];
   $0_1 = HEAPU8[$0_1 + 2 | 0];
   if (($1_1 ^ $0_1) & 12) {
    break block
   }
   $2_1 = $1_1 >>> 0 < 16 ^ $0_1 >>> 0 > 15;
  }
  return $2_1;
 }

 function $2($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = HEAPU8[$0_1 + 1 | 0];
  $3_1 = ($2_1 & 6) == 6;
  if ($3_1) {
   $4_1 = 96e3
  } else {
   $4_1 = Math_imul(1152 >>> (($2_1 & 14) == 2) | 0, 250)
  }
  $5_1 = $2_1 >>> 3 & 1;
  $0_1 = HEAPU8[$0_1 + 2 | 0];
  $0_1 = (Math_imul($4_1, HEAPU8[(Math_imul($5_1, 45) + Math_imul($2_1 >>> 1 & 3, 15) + ($0_1 >>> 4) | 0) + 7729 | 0]) >>> 0) / (HEAP32[($0_1 & 12) + 7728 >> 2] >>> !$5_1 >>> (($2_1 >>> 4 ^ -1) & 1) >>> 0) | 0;
  $0_1 = $3_1 ? $0_1 & -4 : $0_1;
  return $0_1 ? $0_1 : $1_1;
 }

 function $3($0_1, $1_1) {
  var $2_1 = 0;
  if ($1_1) {
   $2_1 = $0_1;
   while (1) {
    HEAP8[$2_1 | 0] = 0;
    $2_1 = $2_1 + 1 | 0;
    $1_1 = $1_1 - 1 | 0;
    if ($1_1) {
     continue
    }
    break;
   };
  }
  return $0_1;
 }

 function $4($0_1) {
  var $1_1 = 0, $2_1 = 0;
  block : {
   if (HEAPU8[$0_1 | 0] != 255) {
    break block
   }
   $1_1 = HEAPU8[$0_1 + 1 | 0];
   if (!($1_1 & 6) | ($1_1 & 254) != 226 & ($1_1 & 240) != 240) {
    break block
   }
   $0_1 = HEAPU8[$0_1 + 2 | 0];
   if (($0_1 & 240) == 240) {
    break block
   }
   $2_1 = ($0_1 & 12) != 12;
  }
  return $2_1;
 }

 function $5($0_1, $1_1) {
  var $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0;
  $2_1 = HEAP32[$0_1 + 4 >> 2];
  $3_1 = $2_1 + $1_1 | 0;
  HEAP32[$0_1 + 4 >> 2] = $3_1;
  if (($3_1 | 0) <= HEAP32[$0_1 + 8 >> 2]) {
   $0_1 = HEAP32[$0_1 >> 2] + ($2_1 >> 3) | 0;
   $2_1 = $2_1 & 7;
   $4_1 = HEAPU8[$0_1 | 0] & 255 >>> $2_1;
   $1_1 = $1_1 + $2_1 | 0;
   $2_1 = $1_1 - 8 | 0;
   block : {
    if (($2_1 | 0) <= 0) {
     $3_1 = 0;
     break block;
    }
    $0_1 = $0_1 + 1 | 0;
    $5_1 = $1_1 - 9 & -8;
    $1_1 = $2_1;
    $3_1 = 0;
    while (1) {
     $3_1 = $4_1 << $1_1 | $3_1;
     $4_1 = HEAPU8[$0_1 | 0];
     $0_1 = $0_1 + 1 | 0;
     $1_1 = $1_1 - 8 | 0;
     if (($1_1 | 0) > 0) {
      continue
     }
     break;
    };
    $1_1 = $2_1 - $5_1 | 0;
   }
   $0_1 = $4_1 >>> 8 - $1_1 | $3_1;
  } else {
   $0_1 = 0
  }
  return $0_1;
 }

 function $7($0_1, $1_1, $2_1, $3_1) {
  var $4_1 = 0, $5_1 = 0, $6 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = Math_fround(0), $11_1 = 0, $12_1 = 0, $13_1 = Math_fround(0), $14_1 = Math_fround(0), $15_1 = Math_fround(0), $16_1 = Math_fround(0), $17_1 = 0, $18_1 = 0, $19_1 = 0;
  $4_1 = global$0 - 96 | 0;
  global$0 = $4_1;
  if (($3_1 | 0) > 0) {
   $11_1 = $0_1 + 68 | 0;
   $18_1 = $4_1 + 32 | 0;
   $19_1 = $4_1 + 48 | 8;
   while (1) {
    HEAP32[$4_1 >> 2] = HEAP32[$0_1 + 68 >> 2];
    HEAPF32[$4_1 + 48 >> 2] = -HEAPF32[$0_1 >> 2];
    $5_1 = $18_1;
    $8_1 = $19_1;
    $6 = 0;
    while (1) {
     $7_1 = $0_1 + $6 | 0;
     $9_1 = $7_1 + 4 | 0;
     $12_1 = $7_1 + 8 | 0;
     HEAPF32[$5_1 >> 2] = HEAPF32[$9_1 >> 2] - HEAPF32[$12_1 >> 2];
     HEAPF32[$8_1 - 4 >> 2] = HEAPF32[$9_1 >> 2] + HEAPF32[$12_1 >> 2];
     $9_1 = $7_1 + 16 | 0;
     $7_1 = $7_1 + 12 | 0;
     HEAPF32[$5_1 - 4 >> 2] = HEAPF32[$9_1 >> 2] - HEAPF32[$7_1 >> 2];
     HEAPF32[$8_1 >> 2] = -Math_fround(HEAPF32[$7_1 >> 2] + HEAPF32[$9_1 >> 2]);
     $5_1 = $5_1 - 8 | 0;
     $8_1 = $8_1 + 8 | 0;
     $6 = $6 + 16 | 0;
     if (($6 | 0) != 64) {
      continue
     }
     break;
    };
    $24($4_1 + 48 | 0);
    $24($4_1);
    HEAPF32[$4_1 + 4 >> 2] = -HEAPF32[$4_1 + 4 >> 2];
    HEAPF32[$4_1 + 12 >> 2] = -HEAPF32[$4_1 + 12 >> 2];
    HEAPF32[$4_1 + 20 >> 2] = -HEAPF32[$4_1 + 20 >> 2];
    HEAPF32[$4_1 + 28 >> 2] = -HEAPF32[$4_1 + 28 >> 2];
    $5_1 = 0;
    $8_1 = $11_1;
    while (1) {
     $6 = $1_1 + $5_1 | 0;
     $13_1 = HEAPF32[$6 >> 2];
     $10_1 = HEAPF32[($4_1 + 48 | 0) + $5_1 >> 2];
     $14_1 = HEAPF32[$5_1 + 14192 >> 2];
     $15_1 = HEAPF32[$5_1 + 14228 >> 2];
     $16_1 = HEAPF32[$4_1 + $5_1 >> 2];
     HEAPF32[$6 >> 2] = Math_fround($10_1 * $14_1) - Math_fround($15_1 * $16_1);
     $6 = $2_1 + $5_1 | 0;
     $7_1 = $6 + 36 | 0;
     $10_1 = Math_fround(Math_fround($10_1 * $15_1) + Math_fround($16_1 * $14_1));
     HEAPF32[$0_1 + $5_1 >> 2] = Math_fround($13_1 * HEAPF32[$6 >> 2]) - Math_fround($10_1 * HEAPF32[$7_1 >> 2]);
     HEAPF32[$8_1 >> 2] = Math_fround($13_1 * HEAPF32[$7_1 >> 2]) + Math_fround($10_1 * HEAPF32[$6 >> 2]);
     $8_1 = $8_1 - 4 | 0;
     $5_1 = $5_1 + 4 | 0;
     if (($5_1 | 0) != 36) {
      continue
     }
     break;
    };
    $11_1 = $11_1 + 72 | 0;
    $1_1 = $1_1 + 36 | 0;
    $0_1 = $0_1 + 72 | 0;
    $17_1 = $17_1 + 1 | 0;
    if (($17_1 | 0) != ($3_1 | 0)) {
     continue
    }
    break;
   };
  }
  global$0 = $4_1 + 96 | 0;
 }

 function $8($0_1, $1_1, $2_1) {
  var $3_1 = 0, $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = 0, $13_1 = 0, $14_1 = 0;
  $3_1 = global$0 - 32 | 0;
  $4_1 = HEAPF32[$0_1 + 48 >> 2];
  $7_1 = HEAPF32[$0_1 + 36 >> 2];
  $5_1 = Math_fround($4_1 + $7_1);
  $6 = HEAPF32[$0_1 >> 2];
  HEAPF32[$3_1 + 24 >> 2] = $5_1 - $6;
  $8_1 = HEAPF32[$0_1 + 24 >> 2];
  $9_1 = HEAPF32[$0_1 + 12 >> 2];
  $10_1 = Math_fround($8_1 - $9_1);
  $11_1 = HEAPF32[$0_1 + 60 >> 2];
  HEAPF32[$3_1 + 12 >> 2] = -Math_fround($10_1 + $11_1);
  $5_1 = Math_fround(Math_fround(-$6) - Math_fround($5_1 * Math_fround(.5)));
  $6 = Math_fround(Math_fround($8_1 + $9_1) * Math_fround(.8660253882408142));
  HEAPF32[$3_1 + 28 >> 2] = $5_1 - $6;
  $5_1 = Math_fround($6 + $5_1);
  HEAPF32[$3_1 + 20 >> 2] = $5_1;
  $6 = Math_fround($11_1 - Math_fround($10_1 * Math_fround(.5)));
  $4_1 = Math_fround(Math_fround($4_1 - $7_1) * Math_fround(.8660253882408142));
  HEAPF32[$3_1 + 16 >> 2] = $6 - $4_1;
  $4_1 = Math_fround($4_1 + $6);
  HEAPF32[$3_1 + 8 >> 2] = $4_1;
  $13_1 = $3_1 + 24 | 0;
  $14_1 = $3_1 + 12 | 0;
  $0_1 = 0;
  $3_1 = 0;
  while (1) {
   $12_1 = $2_1 + $3_1 | 0;
   $7_1 = HEAPF32[$12_1 >> 2];
   $6 = HEAPF32[$3_1 + 14272 >> 2];
   $8_1 = HEAPF32[$3_1 + 14284 >> 2];
   HEAPF32[$12_1 >> 2] = Math_fround($5_1 * $6) - Math_fround($8_1 * $4_1);
   $9_1 = HEAPF32[$0_1 + 14280 >> 2];
   $5_1 = Math_fround(Math_fround($5_1 * $8_1) + Math_fround($4_1 * $6));
   $4_1 = HEAPF32[$0_1 + 14292 >> 2];
   HEAPF32[$1_1 + $3_1 >> 2] = Math_fround($7_1 * $9_1) - Math_fround($5_1 * $4_1);
   HEAPF32[($0_1 + $1_1 | 0) + 20 >> 2] = Math_fround($5_1 * $9_1) + Math_fround($7_1 * $4_1);
   if (($3_1 | 0) != 8) {
    $0_1 = $0_1 - 4 | 0;
    $4_1 = HEAPF32[$3_1 + $14_1 >> 2];
    $5_1 = HEAPF32[$3_1 + $13_1 >> 2];
    $3_1 = $3_1 + 4 | 0;
    continue;
   }
   break;
  };
 }

 function $9($0_1, $1_1, $2_1) {
  var $3_1 = Math_fround(0), $4_1 = 0, $5_1 = 0;
  $5_1 = 32767;
  $3_1 = Math_fround(Math_fround(HEAPF32[$2_1 + 1792 >> 2] * Math_fround(75038.0)) + Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 3584 >> 2] - HEAPF32[$2_1 >> 2]) * Math_fround(29.0)) + Math_fround(Math_fround(HEAPF32[$2_1 + 256 >> 2] + HEAPF32[$2_1 + 3328 >> 2]) * Math_fround(213.0))) + Math_fround(Math_fround(HEAPF32[$2_1 + 3072 >> 2] - HEAPF32[$2_1 + 512 >> 2]) * Math_fround(459.0))) + Math_fround(Math_fround(HEAPF32[$2_1 + 768 >> 2] + HEAPF32[$2_1 + 2816 >> 2]) * Math_fround(2037.0))) + Math_fround(Math_fround(HEAPF32[$2_1 + 2560 >> 2] - HEAPF32[$2_1 + 1024 >> 2]) * Math_fround(5153.0))) + Math_fround(Math_fround(HEAPF32[$2_1 + 1280 >> 2] + HEAPF32[$2_1 + 2304 >> 2]) * Math_fround(6574.0))) + Math_fround(Math_fround(HEAPF32[$2_1 + 2048 >> 2] - HEAPF32[$2_1 + 1536 >> 2]) * Math_fround(37489.0))));
  $4_1 = 32767;
  block : {
   if ($3_1 >= Math_fround(32766.5)) {
    break block
   }
   $4_1 = 32768;
   if ($3_1 <= Math_fround(-32767.5)) {
    break block
   }
   $3_1 = Math_fround($3_1 + Math_fround(.5));
   block1 : {
    if (Math_fround(Math_abs($3_1)) < Math_fround(2147483648.0)) {
     $4_1 = ~~$3_1;
     break block1;
    }
    $4_1 = -2147483648;
   }
   $4_1 = $4_1 + ($4_1 >> 15) | 0;
  }
  HEAP16[$0_1 >> 1] = $4_1;
  $3_1 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(HEAPF32[$2_1 + 3592 >> 2] * Math_fround(104.0)) + Math_fround(HEAPF32[$2_1 + 3080 >> 2] * Math_fround(1567.0))) + Math_fround(HEAPF32[$2_1 + 2568 >> 2] * Math_fround(9727.0))) + Math_fround(HEAPF32[$2_1 + 2056 >> 2] * Math_fround(64019.0))) + Math_fround(HEAPF32[$2_1 + 1544 >> 2] * Math_fround(-9975.0))) + Math_fround(HEAPF32[$2_1 + 1032 >> 2] * Math_fround(-45.0))) + Math_fround(HEAPF32[$2_1 + 520 >> 2] * Math_fround(146.0))) + Math_fround(HEAPF32[$2_1 + 8 >> 2] * Math_fround(-5.0)));
  block2 : {
   if ($3_1 >= Math_fround(32766.5)) {
    break block2
   }
   $5_1 = 32768;
   if ($3_1 <= Math_fround(-32767.5)) {
    break block2
   }
   $3_1 = Math_fround($3_1 + Math_fround(.5));
   block3 : {
    if (Math_fround(Math_abs($3_1)) < Math_fround(2147483648.0)) {
     $2_1 = ~~$3_1;
     break block3;
    }
    $2_1 = -2147483648;
   }
   $5_1 = ($2_1 >> 15) + $2_1 | 0;
  }
  HEAP16[($1_1 << 5) + $0_1 >> 1] = $5_1;
 }

 function $10($0_1, $1_1, $2_1) {
  var $3_1 = 0;
  block : {
   if ($0_1 >>> 0 <= $1_1 >>> 0) {
    if (!$2_1) {
     break block
    }
    $3_1 = $0_1;
    while (1) {
     HEAP8[$3_1 | 0] = HEAPU8[$1_1 | 0];
     $3_1 = $3_1 + 1 | 0;
     $1_1 = $1_1 + 1 | 0;
     $2_1 = $2_1 - 1 | 0;
     if ($2_1) {
      continue
     }
     break;
    };
    break block;
   }
   if (!$2_1) {
    break block
   }
   $3_1 = $0_1 - 1 | 0;
   $1_1 = $1_1 - 1 | 0;
   while (1) {
    HEAP8[$2_1 + $3_1 | 0] = HEAPU8[$1_1 + $2_1 | 0];
    $2_1 = $2_1 - 1 | 0;
    if ($2_1) {
     continue
    }
    break;
   };
  }
  return $0_1;
 }

 function $11() {
  return HEAP32[256];
 }

 function $12() {
  return HEAP32[257];
 }

 function $13() {
  return HEAP32[258];
 }

 function $14() {
  HEAP8[7192] = 0;
 }

 function $15() {
  return 80896;
 }

 function $16() {
  return HEAP32[1927];
 }

 function $17($0_1) {
  $0_1 = $0_1 | 0;
  var $1_1 = 0, $2_1 = 0;
  $1_1 = $0_1 + 3 & -4;
  $2_1 = (__wasm_memory_size() << 16) - 80896 | 0;
  if ($1_1 >>> 0 > $2_1 >>> 0) {
   __wasm_memory_grow(($1_1 - $2_1 >>> 16 | 0) + 1 | 0)
  }
  HEAP32[1928] = 0;
  HEAP32[1929] = 0;
  HEAP32[1927] = $0_1;
  HEAP32[1930] = 0;
  HEAP32[1931] = 0;
 }

 function $18() {
  return (HEAP32[1927] + 3 & -4) + 80896 | 0;
 }

 function $19() {
  return HEAP32[1928];
 }

 function $20() {
  return +HEAPF64[965];
 }

 function $21($0_1) {
  $0_1 = +$0_1;
  var $1_1 = 0, $2_1 = 0;
  $1_1 = global$0 - 32 | 0;
  global$0 = $1_1;
  $22(80896, HEAP32[1927], $0_1, $1_1 + 16 | 0, $1_1 + 12 | 0, $1_1);
  HEAP32[258] = HEAP32[$1_1 + 24 >> 2];
  $2_1 = HEAP32[$1_1 + 20 >> 2];
  HEAP32[256] = HEAP32[$1_1 + 16 >> 2];
  HEAP32[257] = $2_1;
  HEAP32[1929] = HEAP32[$1_1 + 12 >> 2];
  $2_1 = HEAP32[$1_1 + 4 >> 2];
  HEAP32[1930] = HEAP32[$1_1 >> 2];
  HEAP32[1931] = $2_1;
  global$0 = $1_1 + 32 | 0;
 }

 function $22($0_1, $1_1, $2_1, $3_1, $4_1, $5_1) {
  var $6 = 0, $7_1 = 0, $8_1 = 0, $9_1 = 0, $10_1 = 0.0;
  $7_1 = global$0 - 32 | 0;
  global$0 = $7_1;
  HEAP32[$3_1 >> 2] = 0;
  HEAP32[$3_1 + 4 >> 2] = 0;
  HEAP32[$3_1 + 8 >> 2] = 0;
  HEAP32[$5_1 >> 2] = 0;
  HEAP32[$5_1 + 4 >> 2] = 0;
  HEAP32[$4_1 >> 2] = 0;
  block : {
   if (!$1_1) {
    break block
   }
   $8_1 = 1;
   while (1) {
    $9_1 = $0($0_1 + $6 | 0, $1_1 - $6 | 0, 0, $7_1 + 8 | 0);
    if (!$9_1) {
     $6 = HEAP32[$7_1 + 8 >> 2];
     if (($6 | 0) <= 0) {
      break block
     }
     $6 = $6 + HEAP32[$4_1 >> 2] | 0;
     HEAP32[$4_1 >> 2] = $6;
     if ($1_1 >>> 0 > $6 >>> 0) {
      continue
     }
     break block;
    }
    $6 = HEAP32[$7_1 + 16 >> 2];
    block1 : {
     if ($8_1) {
      HEAP32[$3_1 >> 2] = $6;
      $8_1 = HEAP32[$7_1 + 12 >> 2];
      HEAP32[$3_1 + 4 >> 2] = $8_1;
      break block1;
     }
     if (($6 | 0) != HEAP32[$3_1 >> 2]) {
      break block
     }
     $8_1 = HEAP32[$7_1 + 12 >> 2];
     if (($8_1 | 0) != HEAP32[$3_1 + 4 >> 2]) {
      break block
     }
    }
    $10_1 = +($9_1 | 0) / +($6 | 0) + HEAPF64[$5_1 >> 3];
    if ($2_1 >= 0.0 & $10_1 >= $2_1) {
     break block
    }
    HEAPF64[$5_1 >> 3] = $10_1;
    $6 = HEAP32[$4_1 >> 2] + HEAP32[$7_1 + 8 >> 2] | 0;
    HEAP32[$4_1 >> 2] = $6;
    HEAP32[$3_1 + 8 >> 2] = HEAP32[$3_1 + 8 >> 2] + Math_imul($8_1, $9_1);
    $8_1 = 0;
    if ($1_1 >>> 0 > $6 >>> 0) {
     continue
    }
    break;
   };
  }
  global$0 = $7_1 + 32 | 0;
 }

 function $23($0_1) {
  $0_1 = +$0_1;
  var $1_1 = 0, $2_1 = 0, $3_1 = 0, $4_1 = 0, $5_1 = 0, $6 = 0, $7_1 = 0, $8_1 = 0;
  $1_1 = global$0 + -64 | 0;
  global$0 = $1_1;
  HEAP32[$1_1 + 20 >> 2] = 0;
  HEAP32[$1_1 + 8 >> 2] = 0;
  HEAP32[$1_1 + 12 >> 2] = 0;
  $2_1 = HEAP32[1929];
  $6 = $2_1 + 80896 | 0;
  $4_1 = HEAP32[1927] - $2_1 | 0;
  $22($6, $4_1, $0_1, $1_1 + 24 | 0, $1_1 + 20 | 0, $1_1 + 8 | 0);
  $2_1 = HEAP32[1927];
  $7_1 = HEAP32[$1_1 + 32 >> 2];
  $3_1 = $7_1 << 1;
  $5_1 = ($2_1 + $3_1 | 0) + 3 & -4;
  $8_1 = (__wasm_memory_size() << 16) - 80896 | 0;
  if ($5_1 >>> 0 > $8_1 >>> 0) {
   __wasm_memory_grow(($5_1 - $8_1 >>> 16 | 0) + 1 | 0);
   $2_1 = HEAP32[1927];
  }
  HEAP32[1928] = $3_1;
  block : {
   if (!$4_1) {
    break block
   }
   $5_1 = ($2_1 + 3 & -4) + 80896 | 0;
   $3_1 = 0;
   $2_1 = 0;
   while (1) {
    if (($2_1 | 0) >= ($7_1 | 0)) {
     break block
    }
    $2_1 = Math_imul($0($3_1 + $6 | 0, $4_1 - $3_1 | 0, $5_1 + ($2_1 << 1) | 0, $1_1 + 40 | 0), HEAP32[$1_1 + 44 >> 2]) + $2_1 | 0;
    $3_1 = HEAP32[$1_1 + 40 >> 2] + $3_1 | 0;
    if ($4_1 >>> 0 > $3_1 >>> 0) {
     continue
    }
    break;
   };
  }
  $2_1 = HEAP32[$1_1 + 28 >> 2];
  HEAP32[256] = HEAP32[$1_1 + 24 >> 2];
  HEAP32[257] = $2_1;
  HEAP32[258] = HEAP32[$1_1 + 32 >> 2];
  HEAP32[1929] = HEAP32[1929] + HEAP32[$1_1 + 20 >> 2];
  HEAPF64[965] = HEAPF64[$1_1 + 8 >> 3] + HEAPF64[965];
  global$0 = $1_1 - -64 | 0;
 }

 function $24($0_1) {
  var $1_1 = Math_fround(0), $2_1 = Math_fround(0), $3_1 = Math_fround(0), $4_1 = Math_fround(0), $5_1 = Math_fround(0), $6 = Math_fround(0), $7_1 = Math_fround(0), $8_1 = Math_fround(0), $9_1 = Math_fround(0), $10_1 = Math_fround(0), $11_1 = Math_fround(0), $12_1 = Math_fround(0), $13_1 = Math_fround(0), $14_1 = Math_fround(0);
  $5_1 = HEAPF32[$0_1 >> 2];
  $8_1 = HEAPF32[$0_1 + 24 >> 2];
  $2_1 = Math_fround($5_1 - $8_1);
  $3_1 = HEAPF32[$0_1 + 16 >> 2];
  $1_1 = HEAPF32[$0_1 + 32 >> 2];
  $6 = HEAPF32[$0_1 + 8 >> 2];
  $4_1 = Math_fround($3_1 + Math_fround($1_1 - $6));
  HEAPF32[$0_1 + 16 >> 2] = $2_1 + $4_1;
  $9_1 = Math_fround($2_1 - Math_fround($4_1 * Math_fround(.5)));
  $2_1 = HEAPF32[$0_1 + 4 >> 2];
  $4_1 = HEAPF32[$0_1 + 20 >> 2];
  $7_1 = HEAPF32[$0_1 + 28 >> 2];
  $10_1 = Math_fround(Math_fround(Math_fround($2_1 - $4_1) - $7_1) * Math_fround(.8660253882408142));
  HEAPF32[$0_1 + 4 >> 2] = $9_1 + $10_1;
  $11_1 = Math_fround(Math_fround($3_1 - $1_1) * Math_fround(.1736481785774231));
  $5_1 = Math_fround($5_1 + Math_fround($8_1 * Math_fround(.5)));
  $8_1 = Math_fround(Math_fround($6 + $1_1) * Math_fround(.7660444378852844));
  $12_1 = Math_fround($11_1 + Math_fround($5_1 - $8_1));
  $13_1 = Math_fround(Math_fround($2_1 + $4_1) * Math_fround(.9848077297210693));
  $1_1 = Math_fround(HEAPF32[$0_1 + 12 >> 2] * Math_fround(.8660253882408142));
  $2_1 = Math_fround(Math_fround($2_1 + $7_1) * Math_fround(.6427876353263855));
  $14_1 = Math_fround(Math_fround($13_1 - $1_1) - $2_1);
  HEAPF32[$0_1 + 12 >> 2] = $12_1 + $14_1;
  HEAPF32[$0_1 + 20 >> 2] = $12_1 - $14_1;
  HEAPF32[$0_1 + 28 >> 2] = $9_1 - $10_1;
  $3_1 = Math_fround(Math_fround($6 + $3_1) * Math_fround(.9396926164627075));
  $6 = Math_fround(Math_fround($3_1 + $5_1) - $11_1);
  $4_1 = Math_fround(Math_fround($4_1 - $7_1) * Math_fround(.3420201539993286));
  $7_1 = Math_fround(Math_fround($4_1 - $1_1) - $13_1);
  HEAPF32[$0_1 + 32 >> 2] = $6 + $7_1;
  $3_1 = Math_fround(Math_fround($5_1 - $3_1) + $8_1);
  $1_1 = Math_fround(Math_fround($1_1 + $4_1) - $2_1);
  HEAPF32[$0_1 + 24 >> 2] = $3_1 + $1_1;
  HEAPF32[$0_1 + 8 >> 2] = $3_1 - $1_1;
  HEAPF32[$0_1 >> 2] = $6 - $7_1;
 }

 initActiveSegments(HEAPU8);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }

 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages < newPages) && (newPages < 65536)) {
   var newBuffer = new ArrayBuffer(newPages << 16);
   var newHEAP8 = new Int8Array(newBuffer);
   newHEAP8.set(HEAP8);
   HEAP8 = new Int8Array(newBuffer);
   HEAP16 = new Int16Array(newBuffer);
   HEAP32 = new Int32Array(newBuffer);
   HEAPU8 = new Uint8Array(newBuffer);
   HEAPU16 = new Uint16Array(newBuffer);
   HEAPU32 = new Uint32Array(newBuffer);
   HEAPF32 = new Float32Array(newBuffer);
   HEAPF64 = new Float64Array(newBuffer);
   buffer = newBuffer;
  }
  return oldPages;
 }

 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   },
   "buffer": {
    "get": function () {
     return buffer;
    }

   }
  }),
  "__heap_base": {
   get value() {
    return global$1;
   },
   set value(_global$1) {
    global$1 = _global$1;
   }
  },
  "decode_results_sampling_rate": $11,
  "decode_results_num_channels": $12,
  "decode_results_num_samples": $13,
  "decoder_init": $14,
  "decoder_mp3_data_offset": $15,
  "decoder_mp3_data_size": $16,
  "decoder_set_mp3_data_size": $17,
  "decoder_pcm_data_offset": $18,
  "decoder_pcm_data_size": $19,
  "decoder_current_time": $20,
  "decoder_seek": $21,
  "decoder_decode": $23
 };
}

export function createMp3Decoder() { return asmFunc({}); }
