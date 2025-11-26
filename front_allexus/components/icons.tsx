import React from 'react';
import {
  Home,
  Building,
  People,
  Book,
  Money,
  Setting2,
  Teacher,
  Bookmark,
  VolumeHigh,
  Calendar,
  User,
  Logout,
  ArrowDown2,
  Notification,
  IconProps,
  Hashtag,
  MoneyRecive,
  UserRemove,
  Eye,
  EyeSlash,
  Edit,
  Trash,
  SearchNormal1,
  Whatsapp,
  Sms,
  Add,
  CloseCircle,
  ArrowRight2,
  ArrowLeft2,
  Filter,
  DocumentUpload,
  Link1,
  TickCircle,
  UserAdd,
  Refresh,
  Book1,
  Image,
  Category,
  Send2,
  Share,
  Tag,
  Star1,
  Menu,
} from 'iconsax-react';

// Re-export icons from iconsax-react with the names used throughout the app.
// By adding color="currentColor", we force the icons to inherit the color from
// the parent element's text color, making them compatible with Tailwind's text utilities.

export const HomeIcon = (props: IconProps) => <Home color="currentColor" {...props} />;
export const BuildingOfficeIcon = (props: IconProps) => <Building color="currentColor" {...props} />;
export const UsersIcon = (props: IconProps) => <People color="currentColor" {...props} />;
export const BookOpenIcon = (props: IconProps) => <Book color="currentColor" {...props} />;
export const BanknotesIcon = (props: IconProps) => <Money color="currentColor" {...props} />;
export const Cog6ToothIcon = (props: IconProps) => <Setting2 color="currentColor" {...props} />;
export const AcademicCapIcon = (props: IconProps) => <Teacher color="currentColor" {...props} />;
export const ClipboardDocumentListIcon = (props: IconProps) => <Bookmark color="currentColor" {...props} />;
export const MegaphoneIcon = (props: IconProps) => <VolumeHigh color="currentColor" {...props} />;
export const CalendarDaysIcon = (props: IconProps) => <Calendar color="currentColor" {...props} />;
export const UserCircleIcon = (props: IconProps) => <User color="currentColor" {...props} />;
export const LogoutIcon = (props: IconProps) => <Logout color="currentColor" {...props} />;
export const ChevronDownIcon = (props: IconProps) => <ArrowDown2 color="currentColor" {...props} />;
export const NotificationIcon = (props: IconProps) => <Notification color="currentColor" {...props} />;
export const FrequencyIcon = (props: IconProps) => <Hashtag color="currentColor" {...props} />;
export const InadimplenciaIcon = (props: IconProps) => <Money color="currentColor" {...props} />;
export const TurmasIcon = (props: IconProps) => <Category color="currentColor" {...props} />;
export const EyeIcon = (props: IconProps) => <Eye color="currentColor" {...props} />;
export const EyeSlashIcon = (props: IconProps) => <EyeSlash color="currentColor" {...props} />;
export const EditIcon = (props: IconProps) => <Edit color="currentColor" {...props} />;
export const TrashIcon = (props: IconProps) => <Trash color="currentColor" {...props} />;
export const SearchIcon = (props: IconProps) => <SearchNormal1 color="currentColor" {...props} />;
export const WhatsappIcon = (props: IconProps) => <Whatsapp color="currentColor" {...props} />;
export const EmailIcon = (props: IconProps) => <Sms color="currentColor" {...props} />;
export const AddIcon = (props: IconProps) => <Add color="currentColor" {...props} />;
export const CloseIcon = (props: IconProps) => <CloseCircle color="currentColor" {...props} />;
export const ArrowRightIcon = (props: IconProps) => <ArrowRight2 color="currentColor" {...props} />;
export const ArrowLeftIcon = (props: IconProps) => <ArrowLeft2 color="currentColor" {...props} />;
export const FilterIcon = (props: IconProps) => <Filter color="currentColor" {...props} />;
export const DocumentUploadIcon = (props: IconProps) => <DocumentUpload color="currentColor" {...props} />;
export const LinkIcon = (props: IconProps) => <Link1 color="currentColor" {...props} />;
export const TickCircleIcon = (props: IconProps) => <TickCircle color="currentColor" {...props} />;
export const UserAddIcon = (props: IconProps) => <UserAdd color="currentColor" {...props} />;
export const RefreshIcon = (props: IconProps) => <Refresh color="currentColor" {...props} />;
export const CurriculumIcon = (props: IconProps) => <Book1 color="currentColor" {...props} />;
export const ImageIcon = (props: IconProps) => <Image color="currentColor" {...props} />;
export const SendIcon = (props: IconProps) => <Send2 color="currentColor" {...props} />;
export const ShareIcon = (props: IconProps) => <Share color="currentColor" {...props} />;
export const TagIcon = (props: IconProps) => <Tag color="currentColor" {...props} />;
export const StarIcon = (props: IconProps) => <Star1 color="currentColor" {...props} />;
export const MenuIcon = (props: IconProps) => <Menu color="currentColor" {...props} />;




// Re-export the type as well
export type { IconProps };