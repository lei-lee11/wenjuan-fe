import axios, { DataType } from "./ajax";
export type SearchOption = {
  keyword: string;
  isStar: boolean;
  isDelete: boolean;
  page: number;
  pageSize: number;
};

//获取单个问卷信息
export async function getQuestionService(id: string): Promise<DataType> {
  const url = `/api/question/${id}`;
  const data = (await axios.get(url)) as DataType;
  return data;
}
//创建问卷
export async function createQuestionService(): Promise<DataType> {
  const url = `/api/question`;
  const data = (await axios.post(url)) as DataType;
  return data;
}
//获取问卷列表
export async function getQuestionListService(
  opt: Partial<SearchOption>,
): Promise<DataType> {
  const url = `/api/question`;
  const data = (await axios.get(url, { params: opt })) as DataType;
  return data;
}
//修改问卷
export async function updateQuestionService(
  id: string,
  opt: Partial<DataType>,
): Promise<DataType> {
  const url = `/api/question/${id}`;
  const data = (await axios.patch(url, opt)) as DataType;
  return data;
}
//复制问卷
export async function duplicationQuestionService(
  id: string,
): Promise<DataType> {
  const url = `/api/question/duplicate/${id}`;
  const data = (await axios.post(url)) as DataType;
  return data;
}
//批量彻底删除
export async function batchDeleteQuestionService(
  ids: string[],
): Promise<DataType> {
  const url = `/api/question`;
  const data = (await axios.delete(url, { data: { ids } })) as DataType;
  return data;
}
