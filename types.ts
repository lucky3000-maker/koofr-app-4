export interface KoofrCredentials {
  email: string;
  password: string; // App password
  mountId?: string; // The ID of the primary mount
}

export interface KoofrFile {
  name: string;
  type: 'dir' | 'file';
  contentType: string;
  size: number;
  modified: number; // Timestamp
  hash?: string;
  path: string; // Full path constructed manually
}

export enum SortOption {
  NAME_ASC = 'Name (A-Z)',
  NAME_DESC = 'Name (Z-A)',
  SIZE_ASC = 'Size (Smallest)',
  SIZE_DESC = 'Size (Largest)',
  MODIFIED_ASC = 'Oldest',
  MODIFIED_DESC = 'Newest',
  SHUFFLE = 'Shuffle',
}

export interface ViewState {
  currentPath: string;
  files: KoofrFile[];
  isLoading: boolean;
  error: string | null;
}
