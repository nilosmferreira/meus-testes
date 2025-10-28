import { getInversoes, Modalidade } from './inversoes';

describe('getInversoes - Modalidade Milhar', () => {
  describe('Testes básicos com 4 dígitos', () => {
    test('should return 24 permutations for "1234" with MIL modalidade', () => {
      const numero = "1234";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(24);
      
      // Verify all permutations are unique
      const uniqueResults = new Set(result);
      expect(uniqueResults.size).toBe(24);
      
      // Verify some expected permutations
      expect(result).toContain('1234');
      expect(result).toContain('1243');
      expect(result).toContain('4321');
      expect(result).toContain('2341');
    });

    test('should return all valid permutations for "1234"', () => {
      const numero = "1234";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      // All results should be 4 digits long
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[1234]{4}$/);
      });
    });
  });

  describe('Testes com diferentes quantidades de dígitos', () => {
    test('should handle 5 digits - uses only first 4 for MIL', () => {
      const numero = "12345";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(120); // 5P4 = 5!/(5-4)! = 120
      
      // All permutations should use digits from 1,2,3,4,5 but only 4 at a time
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[12345]{4}$/);
      });
    });

    test('should handle 6 digits - uses only first 4 for MIL', () => {
      const numero = "123456";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);

      expect(result).toHaveLength(360); // 6P4 = 6!/(6-4)! = 360
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[123456]{4}$/);
      });
    });

    test('should handle 7 digits - uses only first 4 for MIL', () => {
      const numero = "1234567";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(840); // 7P4 = 7!/(7-4)! = 840
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[1234567]{4}$/);
      });
    });

    test('should handle 8 digits - uses only first 4 for MIL', () => {
      const numero = "12345678";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(1680); // 8P4 = 8!/(8-4)! = 1680
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[12345678]{4}$/);
      });
    });

    test('should handle 9 digits - uses only first 4 for MIL', () => {
      const numero = "123456789";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(3024); // 9P4 = 9!/(9-4)! = 3024
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[123456789]{4}$/);
      });
    });

    test('should handle 10 digits - uses only first 4 for MIL', () => {
      const numero = "1234567890";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(5040); // 10P4 = 10!/(10-4)! = 5040
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[1234567890]{4}$/);
      });
    });
  });

  describe('Testes com dígitos repetidos', () => {
    test('should handle repeated digits without checkDuplicates', () => {
      const numero = "1123";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade, false);
      
      // With repeated digits, we get fewer unique permutations
      expect(result.length).toBeGreaterThan(0);
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[123]{4}$/);
      });
    });

    test('should handle repeated digits with checkDuplicates', () => {
      const numero = "1123";
      const modalidade = Modalidade.MIL;
      const resultWithDuplicates = getInversoes(numero, modalidade, false);
      const resultWithoutDuplicates = getInversoes(numero, modalidade, true);
      
      expect(resultWithoutDuplicates.length).toBeLessThanOrEqual(resultWithDuplicates.length);
      
      // Check uniqueness
      const uniqueResults = new Set(resultWithoutDuplicates);
      expect(uniqueResults.size).toBe(resultWithoutDuplicates.length);
    });

    test('should handle all same digits', () => {
      const numero = "1111";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade, true);
      
      expect(result).toHaveLength(1);
      expect(result[0]).toBe('1111');
    });
  });

  describe('Testes de validação', () => {
    test('should throw error for insufficient digits', () => {
      const numero = "123"; // Only 3 digits for MIL
      const modalidade = Modalidade.MIL;
      
      expect(() => {
        getInversoes(numero, modalidade);
      }).toThrow('Número insuficiente de dígitos');
    });

    test('should handle numbers with non-digit characters', () => {
      const numero = "1-2-3-4-5-6-7-8-9-0";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      expect(result).toHaveLength(5040); // 10P4 = 5040
      
      result.forEach(perm => {
        expect(perm).toHaveLength(4);
        expect(perm).toMatch(/^[1234567890]{4}$/);
      });
    });
  });

  describe('Performance tests', () => {
    test('should handle large inputs efficiently', () => {
      const numero = "1234567890".repeat(2); // 20 digits
      const modalidade = Modalidade.MIL;
      
      const startTime = Date.now();
      const result = getInversoes(numero, modalidade);
      const endTime = Date.now();
      
      expect(result).toHaveLength(116280); // Only uses first 10 unique digits
      expect(endTime - startTime).toBeLessThan(1000); // Should complete in less than 1 second
    });
  });

  describe('Testes específicos de permutações', () => {
    test('should generate all possible 4-digit permutations', () => {
      const numero = "1234";
      const modalidade = Modalidade.MIL;
      const result = getInversoes(numero, modalidade);
      
      // Expected permutations array for verification
      const expectedPermutations = [
        '1234', '1243', '1324', '1342', '1423', '1432',
        '2134', '2143', '2314', '2341', '2413', '2431',
        '3124', '3142', '3214', '3241', '3412', '3421',
        '4123', '4132', '4213', '4231', '4312', '4321'
      ];
      
      expect(result.sort()).toEqual(expectedPermutations.sort());
    });
  });
});
