#include <stdio.h>
#include <stdlib.h>

typedef struct {
  long value;
  size_t count;
} Entry;

int compare(const void *a, const void *b) {
  long v1 = *(const long *)a;
  long v2 = *(const long *)b;

  return (v1 > v2) - (v1 < v2);
}

int comp_count_desc(const void *a, const void *b) {
  const Entry *x = a, *y = b;
  return (x->count < y->count) - (x->count > y->count);
}

int main(void) {
  
  FILE *f = fopen("./input.txt", "r");
  if (!f) {perror("fopen"); return EXIT_FAILURE; }

  size_t len = 0, cap = 1024;
  long *nums = malloc(cap * sizeof *nums);
  if (!nums) { perror("malloc"); fclose(f); return EXIT_FAILURE; }

  long n;
  while (fscanf(f, "%ld", &n) == 1) {
    if (len == cap) {
      cap *= 2;
      long *tmp = realloc(nums, cap * sizeof *nums);
      if (!tmp) { perror("realloc"); fclose(f); return EXIT_FAILURE; }
      nums = tmp;
    }
    nums[len++] = n;
  }
  fclose(f);


  qsort(nums, len ,sizeof *nums, compare);

  Entry *entries = malloc(len * sizeof *entries);
  if (!entries) { perror("malloc"); free(nums); return EXIT_FAILURE; }

  size_t m = 0;
  for (size_t i = 0; i < len;) {
    size_t j = i;
    while (j < len && nums[j] == nums[i]) j++;
    entries[m++] = (Entry){ .value = nums[i], .count = j - i };
    i = j;
  }

  if (m < 3) {
    fprintf(stderr, "We need three distinct values ffs.\n");
    free(entries); free(nums);
    return EXIT_FAILURE;
  }

  qsort(entries, m, sizeof *entries, comp_count_desc);

  long long r1 = 1, r2 = 1;
  for (size_t k = 0; k < 3; k++) {
    r1 *= entries[k].value;
    r2 *= entries[m - 1 - k].value;
  }

  printf("%lld\n%lld\n", r1, r2);
  free(entries);
  free(nums);
  return EXIT_SUCCESS;
}

// gcc 01dustyshed.c -Wall -Werror -fsanitize=address,undefined && ./a.out