import Icon from "@/components/common/icon";
import Tag from "@/components/common/tag";
import { RotateCcwIcon } from "lucide-react";
import { TAGS, TagType } from "@/constants/tags.constant";
import type { Dispatch, SetStateAction } from "react";

const projectTypes = [
  { label: "All", tag: null },
  { label: "Team", tag: TAGS.TEAM },
  { label: "Personal", tag: TAGS.PERSONAL },
] as const;

const technologies = [
  { label: "Next.js", tag: TAGS.NEXTJS },
  { label: "React", tag: TAGS.REACT },
  { label: "Vanilla JS", tag: TAGS.JS },
] as const;

const Filter = ({
  filtered,
  setFiltered,
}: {
  filtered: TagType[];
  setFiltered: Dispatch<SetStateAction<TagType[]>>;
}) => {
  const selectedType = filtered.find((tag) => tag === TAGS.TEAM || tag === TAGS.PERSONAL) ?? null;

  const selectType = (tag: typeof selectedType) => {
    setFiltered((previous) => {
      const technologyFilters = previous.filter(
        (value) => value !== TAGS.TEAM && value !== TAGS.PERSONAL,
      );
      return tag ? [tag, ...technologyFilters] : technologyFilters;
    });
  };

  const toggleTechnology = (tag: TagType) => {
    setFiltered((previous) =>
      previous.includes(tag) ? previous.filter((value) => value !== tag) : [...previous, tag],
    );
  };

  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-2 px-2">
      <div role="group" aria-label="프로젝트 유형" className="flex gap-2">
        {projectTypes.map(({ label, tag }) => (
          <Tag key={label} tag={tag ?? undefined} label={label} button active={selectedType === tag} onClick={() => selectType(tag)} />
        ))}
      </div>
      <span aria-hidden="true" className="h-4 w-px bg-stroke" />
      <div role="group" aria-label="사용 기술" className="flex gap-2">
        {technologies.map(({ label, tag }) => (
          <Tag key={tag} tag={tag} label={label} button active={filtered.includes(tag)} onClick={() => toggleTechnology(tag)} />
        ))}
      </div>
      <Icon onClick={() => setFiltered([])} active={filtered.length > 0}>
        <RotateCcwIcon size={16} aria-label="필터 초기화" />
      </Icon>
    </div>
  );
};

export default Filter;
